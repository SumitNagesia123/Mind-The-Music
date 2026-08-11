import { createContext, useRef, useState, useEffect, useContext } from "react";
import { getYouTubeVideoId } from "./services/youtube";
import { useHistory } from "./HistoryContext";

export const AudioContext = createContext();

function loadAndPlayHtml5(audio, src, onPlay, onError) {
  audio.src = src;
  audio.load();

  const onCanPlay = () => {
    audio.play()
      .then(() => { onPlay && onPlay(); })
      .catch((err) => {
        console.warn("HTML5 audio play error:", err.message);
        onError && onError(err);
      });
  };

  audio.addEventListener("canplay", onCanPlay, { once: true });
  audio.addEventListener("error", () => {
    onError && onError(new Error("load error"));
    audio.removeEventListener("canplay", onCanPlay);
  }, { once: true });
}

export function AudioProvider({ children }) {
  const audioRef = useRef(new Audio());
  const ytPlayerRef = useRef(null);
  const { addHistory, incrementListeningTime } = useHistory();

  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(210);
  const [volume, setVolume] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [error, setError] = useState(null);

  // Dual Player state: 'html5' | 'youtube'
  const [playerMode, setPlayerMode] = useState("youtube");
  const [ytVideoId, setYtVideoId] = useState(null);
  const [resolvingYt, setResolvingYt] = useState(false);

  // HTML5 audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    const onTimeUpdate = () => {
      if (playerMode === "html5") setCurrentTime(audio.currentTime);
    };
    const onDurationChange = () => {
      if (playerMode === "html5") setDuration(audio.duration || 0);
    };
    const onEnded = () => {
      if (playerMode === "html5") {
        if (repeat) {
          audio.currentTime = 0;
          audio.play();
        } else {
          handleNext();
        }
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
    };
  }, [playerMode, repeat, queue, queueIndex, shuffle]);

  // Handle HTML5 volume changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Listening time timer effect
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      incrementListeningTime(1);
    }, 1000);
    return () => clearInterval(interval);
  }, [playing]);

  // Main playTrack handler — guarantees full length YouTube video audio streaming
  const playTrack = async (track, newQueue = null) => {
    if (!track) return;

    // Log listening history
    addHistory(track);

    if (newQueue) {
      setQueue(newQueue);
      const idx = newQueue.findIndex((t) => t.id === track.id);
      setQueueIndex(idx >= 0 ? idx : 0);
    }

    setError(null);
    setCurrent(track);
    setCurrentTime(0);
    // Set default duration to full 3-4 minute song duration (not 30s preview!)
    setDuration(track.duration && track.duration > 30 ? track.duration : 210);

    // Stop HTML5 audio first
    if (audioRef.current) {
      audioRef.current.pause();
    }

    // Check if Jamendo or HTML5 radio track
    const isJamendoOrRadio = track.id?.toString().startsWith("jamendo") || track.id?.toString().startsWith("radio");

    if (isJamendoOrRadio && track.src) {
      setPlayerMode("html5");
      setYtVideoId(null);
      setPlaying(true);
      loadAndPlayHtml5(
        audioRef.current,
        track.src,
        () => setPlaying(true),
        () => {
          setPlaying(false);
          setError(`Audio stream unavailable for: ${track.title}`);
        }
      );
      return;
    }

    // Mainstream / Spotify tracks: ALWAYS play full YouTube video stream!
    setPlayerMode("youtube");
    setResolvingYt(true);
    setPlaying(true);

    // Attempt YouTube video resolution
    const videoId = await getYouTubeVideoId(track.artist, track.title);
    setResolvingYt(false);

    if (videoId) {
      setYtVideoId(videoId);
      return;
    }

    // Secondary fallback search if first video query yielded no ID
    const secondaryVideoId = await getYouTubeVideoId(track.artist, track.title + " Audio");
    if (secondaryVideoId) {
      setYtVideoId(secondaryVideoId);
      return;
    }

    setError(`Full video stream unavailable for: ${track.title}`);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (!current) return;

    if (playerMode === "html5") {
      const audio = audioRef.current;
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    } else if (playerMode === "youtube") {
      setPlaying(!playing);
    }
  };

  const handleNext = () => {
    if (!queue.length) return;
    let nextIdx = shuffle
      ? Math.floor(Math.random() * queue.length)
      : (queueIndex + 1) % queue.length;
    setQueueIndex(nextIdx);
    if (queue[nextIdx]) playTrack(queue[nextIdx]);
  };

  const handlePrev = () => {
    if (!queue.length) return;
    if (currentTime > 3) {
      seekTo(0);
      return;
    }
    const prevIdx = (queueIndex - 1 + queue.length) % queue.length;
    setQueueIndex(prevIdx);
    if (queue[prevIdx]) playTrack(queue[prevIdx]);
  };

  const seekTo = (time) => {
    setCurrentTime(time);
    if (playerMode === "html5") {
      audioRef.current.currentTime = time;
    } else if (playerMode === "youtube" && ytPlayerRef.current) {
      try {
        if (typeof ytPlayerRef.current.seekTo === "function") {
          ytPlayerRef.current.seekTo(time, true);
        }
      } catch {}
    }
  };

  const changeVolume = (v) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const addToQueue = (track) => {
    if (!track) return;
    setQueue((prev) => [...prev, track]);
  };

  const playNextInQueue = (track) => {
    if (!track) return;
    setQueue((prev) => {
      const nextQueue = [...prev];
      nextQueue.splice(queueIndex + 1, 0, track);
      return nextQueue;
    });
  };

  const removeFromQueue = (index) => {
    setQueue((prev) => prev.filter((_, i) => i !== index));
    if (index < queueIndex) {
      setQueueIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const moveQueueItem = (fromIdx, toIdx) => {
    if (fromIdx < 0 || fromIdx >= queue.length || toIdx < 0 || toIdx >= queue.length) return;
    setQueue((prev) => {
      const updated = [...prev];
      const [movedItem] = updated.splice(fromIdx, 1);
      updated.splice(toIdx, 0, movedItem);
      return updated;
    });
  };

  const clearQueue = () => {
    if (current) {
      setQueue([current]);
      setQueueIndex(0);
    } else {
      setQueue([]);
      setQueueIndex(0);
    }
  };

  // YouTube player event callbacks
  const handleYtReady = (ytPlayer) => {
    ytPlayerRef.current = ytPlayer;
  };

  const handleYtStateChange = (state) => {
    // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
    if (state === 1) {
      setPlaying(true);
    } else if (state === 2) {
      setPlaying(false);
    } else if (state === 0) {
      if (repeat) {
        if (ytPlayerRef.current && typeof ytPlayerRef.current.seekTo === "function") {
          ytPlayerRef.current.seekTo(0, true);
          ytPlayerRef.current.playVideo();
        }
      } else {
        handleNext();
      }
    }
  };

  const handleYtTimeUpdate = (currTime, durTime) => {
    if (playerMode === "youtube") {
      setCurrentTime(currTime);
      if (durTime > 30) {
        setDuration(durTime);
      }
    }
  };

  const handleYtError = async (errCode) => {
    console.warn("YouTube player error code caught:", errCode);
    if (current && playerMode === "youtube") {
      // Retry loading alternate audio video ID
      const altVid = await getYouTubeVideoId(current.artist, current.title + " Topic");
      if (altVid) {
        setYtVideoId(altVid);
      }
    }
  };

  return (
    <AudioContext.Provider
      value={{
        current,
        playing,
        currentTime,
        duration,
        volume,
        shuffle,
        repeat,
        queue,
        queueIndex,
        error,
        playerMode,
        ytVideoId,
        resolvingYt,
        playTrack,
        togglePlay,
        handleNext,
        handlePrev,
        seekTo,
        changeVolume,
        setShuffle,
        setRepeat,
        setQueue,
        setQueueIndex,
        addToQueue,
        playNextInQueue,
        removeFromQueue,
        moveQueueItem,
        clearQueue,
        handleYtReady,
        handleYtStateChange,
        handleYtTimeUpdate,
        handleYtError,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}

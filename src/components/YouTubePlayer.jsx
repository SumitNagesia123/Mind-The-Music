import { useEffect, useRef } from "react";
import { loadYouTubeIframeApi } from "../services/youtube";

export default function YouTubePlayer({
  videoId,
  playing,
  volume,
  isExpanded,
  onCloseVideo,
  currentTrack,
  onReady,
  onStateChange,
  onTimeUpdate,
  onError,
}) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const isReadyRef = useRef(false);
  const pendingVideoIdRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    pendingVideoIdRef.current = videoId;

    loadYouTubeIframeApi().then((YT) => {
      if (!isMounted || !containerRef.current) return;

      if (playerRef.current) {
        try { playerRef.current.destroy(); } catch {}
      }

      playerRef.current = new YT.Player(containerRef.current, {
        height: "180",
        width: "320",
        videoId: pendingVideoIdRef.current || videoId || "",
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          cc_load_policy: 0,
          autohide: 1,
          showinfo: 0,
          showheader: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            isReadyRef.current = true;
            try {
              event.target.setVolume(volume * 100);
              const targetVid = pendingVideoIdRef.current || videoId;
              if (targetVid && typeof event.target.loadVideoById === "function") {
                event.target.loadVideoById(targetVid);
              }
              if (playing) event.target.playVideo();
            } catch (err) {
              console.warn("YouTube onReady error:", err);
            }
            if (onReady) onReady(event.target);
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            if (onStateChange) onStateChange(event.data);
          },
          onError: (event) => {
            console.warn("YouTube player error event code:", event.data);
            if (onError) onError(event.data);
          },
        },
      });
    });

    return () => {
      isMounted = false;
      isReadyRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current && playerRef.current.destroy) {
        try { playerRef.current.destroy(); } catch {}
      }
    };
  }, []);

  // Update video ID smoothly
  useEffect(() => {
    pendingVideoIdRef.current = videoId;
    if (playerRef.current && isReadyRef.current && videoId) {
      try {
        if (typeof playerRef.current.loadVideoById === "function") {
          playerRef.current.loadVideoById(videoId);
          if (playing) playerRef.current.playVideo();
        }
      } catch (e) {
        console.warn("loadVideoById error:", e);
      }
    }
  }, [videoId]);

  // Update playing state
  useEffect(() => {
    if (!playerRef.current || !isReadyRef.current) return;
    try {
      if (playing) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch {}
  }, [playing]);

  // Update volume
  useEffect(() => {
    if (playerRef.current && isReadyRef.current && typeof playerRef.current.setVolume === "function") {
      try { playerRef.current.setVolume(volume * 100); } catch {}
    }
  }, [volume]);

  // High-precision polling timeupdate (100ms interval for frame-precise synced lyrics)
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (playerRef.current && isReadyRef.current && typeof playerRef.current.getCurrentTime === "function") {
        try {
          const curr = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 0;
          if (onTimeUpdate) onTimeUpdate(curr, dur);
        } catch {}
      }
    }, 100);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onTimeUpdate]);

  // Single stable DOM node prevents React from re-creating YouTube player node
  return (
    <div
      style={
        isExpanded
          ? {
              position: "fixed",
              bottom: 96,
              right: 24,
              zIndex: 9999,
              width: 320,
              height: 180,
              maxHeight: 180,
              background: "#000",
              borderRadius: 12,
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.9)",
              overflow: "hidden",
              lineHeight: 0,
              animation: "modalEnter 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards",
            }
          : {
              position: "fixed",
              bottom: -9999,
              left: -9999,
              width: 1,
              height: 1,
              opacity: 0.001,
              pointerEvents: "none",
            }
      }
    >
      {/* Floating Close Button Overlay */}
      {isExpanded && (
        <button
          onClick={onCloseVideo}
          style={{
            position: "absolute",
            top: 6,
            right: 6,
            zIndex: 10000,
            background: "rgba(0,0,0,0.85)",
            color: "#ffffff",
            border: "1px solid rgba(255,255,255,0.4)",
            borderRadius: "50%",
            width: 26,
            height: 26,
            display: "grid",
            placeItems: "center",
            fontSize: 12,
            fontWeight: "bold",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
            lineHeight: 1,
          }}
          title="Minimize Video"
        >
          ✕
        </button>
      )}

      {/* Transparent Hover Mask to completely block YouTube hover overlays & mini cards */}
      {isExpanded && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 320,
            height: 180,
            zIndex: 5,
            background: "transparent",
            cursor: "pointer",
          }}
          title="Click to minimize video"
          onClick={onCloseVideo}
        />
      )}

      {/* Pure 16:9 Video Canvas (320x180) */}
      <div style={{ width: 320, height: 180, overflow: "hidden", lineHeight: 0 }}>
        <div ref={containerRef} id="yt-player-element" style={{ width: 320, height: 180, border: 0 }} />
      </div>
    </div>
  );
}

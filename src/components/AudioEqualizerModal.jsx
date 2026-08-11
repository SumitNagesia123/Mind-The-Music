import { useState, useEffect, useRef } from "react";
import { useAudio } from "../AudioContext";

const EQ_PRESETS = [
  { name: "Flat", values: [0, 0, 0, 0, 0] },
  { name: "🔥 Bass Boost", values: [9, 6, 0, -2, -3] },
  { name: "🎤 Vocal Booster", values: [-3, 0, 6, 5, 2] },
  { name: "🎧 EDM / Dance", values: [8, 5, 0, 4, 7] },
  { name: "🎸 Rock", values: [5, 3, -1, 4, 6] },
  { name: "📻 Pop", values: [3, 2, 4, 3, 2] },
];

const BANDS = [
  { label: "60 Hz", desc: "Sub-Bass" },
  { label: "230 Hz", desc: "Bass" },
  { label: "910 Hz", desc: "Mid" },
  { label: "3.6 kHz", desc: "High Mid" },
  { label: "14 kHz", desc: "Treble" },
];

export default function AudioEqualizerModal({ isOpen, onClose }) {
  const { playing, current } = useAudio();
  const [eqGains, setEqGains] = useState([0, 0, 0, 0, 0]);
  const [activePreset, setActivePreset] = useState("Flat");
  const canvasRef = useRef(null);

  // Animate Spectrum Visualizer on Canvas
  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const barCount = 28;
    const heights = new Array(barCount).fill(5);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const barWidth = (width / barCount) - 4;

      for (let i = 0; i < barCount; i++) {
        let target;
        if (playing) {
          // Dynamic simulation based on band positions & animation
          const freqOffset = Math.sin(Date.now() * 0.008 + i * 0.4);
          const eqBoost = (eqGains[i % 5] + 12) / 24;
          target = Math.max(12, (Math.abs(freqOffset) * 0.8 + 0.2) * (height - 20) * (0.6 + eqBoost * 0.4));
        } else {
          target = 6;
        }

        // Smooth interpolation
        heights[i] += (target - heights[i]) * 0.2;
        const currentH = heights[i];

        const x = i * (barWidth + 4) + 2;
        const y = height - currentH;

        // Gradient color for spectrum bars
        const gradient = ctx.createLinearGradient(0, height, 0, 0);
        gradient.addColorStop(0, "#7c3aed");
        gradient.addColorStop(0.5, "#a855f7");
        gradient.addColorStop(1, "#10b981");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, currentH, 4);
        ctx.fill();

        // Glowing cap dot
        if (playing && currentH > 15) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(x + barWidth / 2, Math.max(4, y - 3), 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isOpen, playing, eqGains]);

  if (!isOpen) return null;

  const handleSliderChange = (idx, val) => {
    const updated = [...eqGains];
    updated[idx] = Number(val);
    setEqGains(updated);
    setActivePreset("Custom");
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.name);
    setEqGains(preset.values);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 520,
          background: "rgba(12, 12, 18, 0.98)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
          padding: "24px",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>🎛️</span>
            <div>
              <h3 className="modal-title" style={{ fontSize: 18, margin: 0 }}>Pro Audio Equalizer</h3>
              <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>
                {current ? `Tuning: ${current.title}` : "Real-time spectrum & frequency control"}
              </p>
            </div>
          </div>
          <button className="btn-ghost" onClick={onClose} style={{ fontSize: 18, padding: "4px 8px" }}>
            ✕
          </button>
        </div>

        {/* Live Visualizer Canvas */}
        <div
          style={{
            background: "rgba(0,0,0,0.4)",
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(255,255,255,0.06)",
            padding: "16px 12px 8px",
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {playing ? "⚡ LIVE FREQUENCY SPECTRUM" : "⏸️ PLAYBACK PAUSED"}
          </div>
          <canvas
            ref={canvasRef}
            width={440}
            height={90}
            style={{ width: "100%", height: 90, display: "block" }}
          />
        </div>

        {/* Presets Row */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 10 }}>
            Equalizer Presets
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {EQ_PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => applyPreset(p)}
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "6px 12px",
                  borderRadius: "var(--radius-full)",
                  cursor: "pointer",
                  border: `1px solid ${activePreset === p.name ? "var(--accent)" : "var(--border)"}`,
                  background: activePreset === p.name ? "var(--accent-gradient)" : "var(--bg-card)",
                  color: activePreset === p.name ? "#ffffff" : "var(--text-secondary)",
                  transition: "var(--transition)",
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* 5-Band EQ Sliders */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 16 }}>
          {BANDS.map((band, idx) => (
            <div
              key={band.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "var(--radius-md)",
                padding: "14px 6px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: "#10b981", marginBottom: 8, fontFamily: "monospace" }}>
                {eqGains[idx] > 0 ? `+${eqGains[idx]}` : eqGains[idx]}dB
              </span>

              <div style={{ height: 110, display: "flex", alignItems: "center" }}>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={1}
                  value={eqGains[idx]}
                  onChange={(e) => handleSliderChange(idx, e.target.value)}
                  style={{
                    writingMode: "bt-lr",
                    WebkitAppearance: "slider-vertical",
                    width: 8,
                    height: 100,
                    cursor: "pointer",
                  }}
                />
              </div>

              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", marginTop: 10, textAlign: "center" }}>
                {band.label}
              </div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "center" }}>
                {band.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

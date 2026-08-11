import { useState } from "react";
import Topbar from "../components/Topbar";
import { useTheme } from "../ThemeContext";

export default function Settings() {
  const { dark, toggleTheme } = useTheme();
  const [quality, setQuality] = useState("high");
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [crossfade, setCrossfade] = useState(false);

  return (
    <>
      <Topbar title="Settings" subtitle="Customize your experience ⚙️" showSearch={false} />

      {/* Appearance */}
      <div className="settings-section">
        <div className="settings-title">🎨 Appearance</div>
        <div className="settings-row">
          <div className="settings-row-info">
            <h4>Dark Mode</h4>
            <p>Switch between dark and light theme</p>
          </div>
          <button className={`toggle ${dark ? "on" : ""}`} onClick={toggleTheme} />
        </div>
      </div>

      {/* Playback */}
      <div className="settings-section">
        <div className="settings-title">🎵 Playback</div>

        <div className="settings-row">
          <div className="settings-row-info">
            <h4>Audio Quality</h4>
            <p>Higher quality uses more data</p>
          </div>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              padding: "8px 14px",
              borderRadius: "var(--radius-sm)",
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="low">Low (64kbps)</option>
            <option value="normal">Normal (128kbps)</option>
            <option value="high">High (320kbps)</option>
          </select>
        </div>

        <div className="settings-row">
          <div className="settings-row-info">
            <h4>Autoplay</h4>
            <p>Automatically play similar songs</p>
          </div>
          <button className={`toggle ${autoplay ? "on" : ""}`} onClick={() => setAutoplay((v) => !v)} />
        </div>

        <div className="settings-row">
          <div className="settings-row-info">
            <h4>Crossfade</h4>
            <p>Blend the end of one song into the next</p>
          </div>
          <button className={`toggle ${crossfade ? "on" : ""}`} onClick={() => setCrossfade((v) => !v)} />
        </div>
      </div>

      {/* Notifications */}
      <div className="settings-section">
        <div className="settings-title">🔔 Notifications</div>
        <div className="settings-row">
          <div className="settings-row-info">
            <h4>Push Notifications</h4>
            <p>New releases and recommendations</p>
          </div>
          <button className={`toggle ${notifications ? "on" : ""}`} onClick={() => setNotifications((v) => !v)} />
        </div>
      </div>

      {/* About */}
      <div className="settings-section">
        <div className="settings-title">ℹ️ About</div>
        <div className="settings-row">
          <div className="settings-row-info">
            <h4>MindTheMusic</h4>
            <p>Version 1.0.0 · Built with ❤️ using React + Vite</p>
          </div>
        </div>
      </div>
    </>
  );
}

import { useState } from "react";
import { Player } from "@remotion/player";
import { BugScene } from "./BugScene";
import { characters } from "./characters";

const BG_OPTIONS = [
  { id: "mint", name: "薄荷绿", color: "#e8ede4" },
  { id: "sky", name: "天空蓝", color: "#e4eaf0" },
  { id: "warm", name: "暖阳黄", color: "#f0ece4" },
  { id: "pink", name: "樱花粉", color: "#f0e4e8" },
  { id: "white", name: "纯白", color: "#f5f5f5" },
];

const FPS = 30;
const DURATION = FPS * 60 * 35;

function App() {
  const [selectedChar, setSelectedChar] = useState(characters[0]);
  const [selectedBg, setSelectedBg] = useState(BG_OPTIONS[0]);
  const [speed, setSpeed] = useState(1);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>BugTV</h1>
        <p style={styles.subtitle}>给猫猫看的小虫子动画</p>
      </header>

      <div style={styles.main}>
        <div style={styles.playerWrapper}>
          <Player
            component={BugScene}
            compositionWidth={1280}
            compositionHeight={720}
            fps={FPS}
            durationInFrames={DURATION}
            style={styles.player}
            inputProps={{
              character: selectedChar,
              bgColor: selectedBg.color,
              speed,
            }}
            controls
            loop
            clickToPlay={false}
          />
        </div>

        <div style={styles.controls}>
          <section>
            <h3 style={styles.sectionTitle}>选择角色</h3>
            <div style={styles.optionGrid}>
              {characters.map((char) => (
                <button
                  key={char.id}
                  onClick={() => setSelectedChar(char)}
                  style={{
                    ...styles.optionBtn,
                    ...(selectedChar.id === char.id
                      ? styles.optionBtnActive
                      : {}),
                  }}
                >
                  <span style={{ fontSize: 22 }}>{char.emoji}</span>
                  <span>{char.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 style={styles.sectionTitle}>背景颜色</h3>
            <div style={styles.optionGrid}>
              {BG_OPTIONS.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => setSelectedBg(bg)}
                  style={{
                    ...styles.colorBtn,
                    backgroundColor: bg.color,
                    ...(selectedBg.id === bg.id ? styles.colorBtnActive : {}),
                  }}
                >
                  {bg.name}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 style={styles.sectionTitle}>
              移动速度 <span style={{ color: "#6c63ff" }}>{speed.toFixed(1)}x</span>
            </h3>
            <div style={styles.sliderRow}>
              <span style={styles.sliderLabel}>慢 0.5x</span>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                style={styles.slider}
              />
              <span style={styles.sliderLabel}>快 2.0x</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#1a1a2e",
    color: "#e0e0e0",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  header: {
    textAlign: "center",
    padding: "32px 16px 16px",
  },
  title: {
    fontSize: 36,
    fontWeight: 700,
    margin: 0,
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginTop: 6,
  },
  main: {
    maxWidth: 960,
    margin: "0 auto",
    padding: "0 16px 48px",
  },
  playerWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    marginBottom: 28,
  },
  player: {
    width: "100%",
    aspectRatio: "16/9",
  },
  controls: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 600,
    marginBottom: 10,
    color: "#aaa",
    letterSpacing: 1,
  },
  optionGrid: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
  },
  optionBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 20px",
    borderRadius: 8,
    border: "2px solid #333",
    backgroundColor: "#252540",
    color: "#ccc",
    fontSize: 15,
    cursor: "pointer",
    transition: "all 0.15s",
  },
  optionBtnActive: {
    borderColor: "#6c63ff",
    backgroundColor: "#2d2b55",
    color: "#fff",
  },
  colorBtn: {
    padding: "10px 18px",
    borderRadius: 8,
    border: "2px solid #333",
    color: "#555",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.15s",
  },
  colorBtnActive: {
    borderColor: "#6c63ff",
    boxShadow: "0 0 0 2px #6c63ff",
  },
  sliderRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  slider: {
    flex: 1,
    height: 6,
    accentColor: "#6c63ff",
    cursor: "pointer",
  },
  sliderLabel: {
    fontSize: 13,
    color: "#666",
    whiteSpace: "nowrap",
  },
};

export default App;

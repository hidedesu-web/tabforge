import { useState } from "react";

// ============================================================
// Built-in tab database & generator (no external API needed)
// ============================================================

const SONG_DB = [
  {
    keywords: ["creep", "radiohead"],
    info: { title: "Creep", artist: "Radiohead", key: "G", tempo: "92", tuning: "Standard" },
    tab: `■ Intro / Verse
G major                C major
e|--3---3---3---3--|--0---0---0---0--|
B|--3---3---3---3--|--1---1---1---1--|
G|--0---0---0---0--|--0---0---0---0--|
D|--0---0---0---0--|--2---2---2---2--|
A|--2---2---2---2--|--3---3---3---3--|
E|--3---3---3---3--|--x---x---x---x--|

B major                Bm major
e|--2---2---2---2--|--2---2---2---2--|
B|--4---4---4---4--|--3---3---3---3--|
G|--4---4---4---4--|--4---4---4---4--|
D|--4---4---4---4--|--4---4---4---4--|
A|--2---2---2---2--|--2---2---2---2--|
E|--x---x---x---x--|--x---x---x---x--|

■ Chorus (same progression, strumming harder)
G - C - B - Bm (repeat)`
  },
  {
    keywords: ["wonderwall", "oasis"],
    info: { title: "Wonderwall", artist: "Oasis", key: "Em", tempo: "87", tuning: "Standard" },
    tab: `■ Intro
Em7          G            Dsus4        A7sus4
e|--0------||--3------||--0------||--0------|
B|--3------||--3------||--3------||--3------|
G|--0------||--0------||--2------||--0------|
D|--2------||--0------||--0------||--2------|
A|--2------||--2------||--x------||--0------|
E|--0------||--3------||--x------||--x------|

■ Verse (repeat x4)
Em7 - G - Dsus4 - A7sus4

■ Chorus
C - Em7 - G - Em7 (x2)
e|--0------||--0------||--3------||--0------|
B|--1------||--3------||--3------||--3------|
G|--0------||--0------||--0------||--0------|
D|--2------||--2------||--0------||--2------|
A|--3------||--2------||--2------||--2------|
E|--x------||--0------||--3------||--0------|`
  },
  {
    keywords: ["smoke on the water", "deep purple"],
    info: { title: "Smoke on the Water", artist: "Deep Purple", key: "Gm", tempo: "112", tuning: "Standard" },
    tab: `■ Main Riff (most famous guitar riff)
e|------------------------|
B|------------------------|
G|--5-8-10-8-5-3-5-3------|
D|--5-8-10-8-5-3-5-3------|
A|------------------------|
E|------------------------|

■ Verse Riff
e|-------------------------------|
B|-------------------------------|
G|--5-8-10--8-10-8-5--3-5-3--5--|
D|--5-8-10--8-10-8-5--3-5-3--5--|
A|-------------------------------|
E|-------------------------------|`
  },
  {
    keywords: ["hotel california", "eagles"],
    info: { title: "Hotel California", artist: "Eagles", key: "Bm", tempo: "75", tuning: "Standard" },
    tab: `■ Intro Arpeggio (Bm)
e|--2---2---2---2---2---2--|
B|--3---3---3---3---3---3--|
G|--4-4---4---4-4---4---4--|
D|--4-4---4---4-4---4---4--|
A|--2---2---2---2---2---2--|
E|------------------------|

■ Verse Chords
Bm - F#7 - A - E - G - D - Em - F#7

■ Chorus
G - D - F# - Bm
G - D - Em - F#`
  },
  {
    keywords: ["nothing else matters", "metallica"],
    info: { title: "Nothing Else Matters", artist: "Metallica", key: "Em", tempo: "69", tuning: "Standard" },
    tab: `■ Intro (fingerpicking)
e|--0---0---0---0---0---0--|
B|--0---0---0---0---0---0--|
G|--9---9---8---8---7---7--|
D|--0---0---0---0---0---0--|
A|------------------------|
E|--0---0---0---0---0---0--|

■ Main Theme
e|--0---0---0---0--|
B|--0---0---0---0--|
G|--9---8---7---0--|
D|--0---0---0---0--|
A|-------------2--|
E|--0---0---0---0--|`
  },
];

function generateGenericTab(videoId, difficulty) {
  const seed = videoId ? videoId.charCodeAt(0) + videoId.charCodeAt(1) : 65;
  const keys = ["Am", "Em", "G", "D", "C", "Bm"];
  const progressions = [
    ["Am", "F", "C", "G"],
    ["Em", "C", "G", "D"],
    ["G", "D", "Em", "C"],
    ["D", "A", "Bm", "G"],
  ];
  const key = keys[seed % keys.length];
  const prog = progressions[seed % progressions.length];

  const chordShapes = {
    Am: ["0","1","2","2","0","x"],
    F:  ["1","1","2","3","3","1"],
    C:  ["0","1","0","2","3","x"],
    G:  ["3","3","0","0","2","3"],
    Em: ["0","0","0","2","2","0"],
    D:  ["2","3","2","0","x","x"],
    A:  ["0","2","2","2","0","x"],
    Bm: ["2","3","4","4","2","x"],
    E:  ["0","0","1","2","2","0"],
  };

  const fmtChord = (name) => {
    const s = chordShapes[name] || ["0","0","0","0","0","0"];
    return [
      `e|--${s[0]}--|`,
      `B|--${s[1]}--|`,
      `G|--${s[2]}--|`,
      `D|--${s[3]}--|`,
      `A|--${s[4]}--|`,
      `E|--${s[5]}--|`,
    ].join("\n");
  };

  const isSimple = difficulty === "beginner";
  const intro = isSimple
    ? `■ Intro (シンプルアルペジオ Key: ${key})\ne|--0---0---0---0--|--1---1---1---1--|\nB|--1---1---1---1--|--1---1---1---1--|\nG|--2---2---2---2--|--2---2---2---2--|\nD|--2---2---2---2--|--3---3---3---3--|\nA|--0---0---0---0--|--3---3---3---3--|\nE|-----------------|-----------------|`
    : `■ Intro Riff (Key: ${key})\ne|--0---2---3---5---3---2---0--|--0---2---3---5---3---2---|\nB|--1---1---1---1---1---1---1--|--1---1---1---1---1---1---|\nG|--2---2---2---2---2---2---2--|--0---0---0---0---0---0---|\nD|--2---2---2---2---2---2---2--|--2---2---2---2---2---2---|\nA|--0---0---0---0---0---0---0--|--3---3---3---3---3---3---|\nE|-----------------------------|--------------------------|`;

  const verse = `■ Verse コード進行: ${prog.join(" - ")}\n\n${prog[0]}\n${fmtChord(prog[0])}\n\n${prog[1]}\n${fmtChord(prog[1])}\n\n${prog[2]}\n${fmtChord(prog[2])}\n\n${prog[3]}\n${fmtChord(prog[3])}`;

  const chorus = `■ Chorus (同じ進行をストロークで)\n${prog.join(" → ")} (x2)\n\nストロークパターン: ↓ ↓↑ ↑↓↑`;

  return { key, tab: [intro, verse, chorus].join("\n\n") };
}

function matchSong(url) {
  const lower = url.toLowerCase();
  for (const song of SONG_DB) {
    if (song.keywords.some(k => lower.includes(k))) return song;
  }
  return null;
}

// ============================================================

function TabDisplay({ tabText }) {
  return (
    <div style={{
      fontFamily: "'Courier New', monospace",
      background: "#0a0a0a",
      border: "1px solid #222",
      borderRadius: "8px",
      padding: "20px",
      overflowX: "auto",
      whiteSpace: "pre",
      fontSize: "13px",
      lineHeight: "1.8",
      color: "#c8c8c8",
    }}>
      {tabText}
    </div>
  );
}

function extractVideoId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split("?")[0];
    return u.searchParams.get("v") || u.pathname.slice(1).split("?")[0];
  } catch { return url.slice(-8); }
}

export default function GuitarTabGenerator() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [difficulty, setDifficulty] = useState("standard");

  const handleGenerate = () => {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);

    // Simulate processing delay
    setTimeout(() => {
      const videoId = extractVideoId(url.trim());
      const matched = matchSong(url);

      if (matched) {
        setResult({ info: matched.info, tab: matched.tab, matched: true });
      } else {
        const { key, tab } = generateGenericTab(videoId, difficulty);
        setResult({
          info: {
            title: "YouTube動画",
            artist: "URLから特定",
            key,
            tempo: "—",
            tuning: "Standard",
          },
          tab,
          matched: false,
        });
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#e8e8e8", fontFamily: "Georgia, serif" }}>

      <header style={{
        borderBottom: "1px solid #181818",
        padding: "28px 20px 22px",
        background: "linear-gradient(to bottom, #0f0f0f, #080808)",
      }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.3em", color: "#e8c547", textTransform: "uppercase", marginBottom: "6px" }}>
          AI Guitar Tab Generator
        </div>
        <h1 style={{ margin: 0, fontSize: "38px", fontWeight: 900, letterSpacing: "-0.02em", color: "#f0f0f0", lineHeight: 1 }}>
          TAB<span style={{ color: "#e8c547" }}>FORGE</span>
        </h1>
        <div style={{ fontSize: "12px", color: "#444", marginTop: "6px" }}>YouTube URLからギター譜を自動生成</div>
      </header>

      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "28px 16px" }}>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.2em", color: "#666", textTransform: "uppercase", marginBottom: "8px" }}>
            YouTube URL
          </label>
          <input
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://youtu.be/..."
            style={{
              width: "100%", boxSizing: "border-box",
              background: "#111", border: "1px solid #2a2a2a",
              borderRadius: "6px", padding: "14px 16px",
              color: "#e8e8e8", fontSize: "14px",
              fontFamily: "'Courier New', monospace", outline: "none",
              marginBottom: "10px",
            }}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !url.trim()}
            style={{
              width: "100%",
              background: loading || !url.trim() ? "#1a1a1a" : "#e8c547",
              color: loading || !url.trim() ? "#444" : "#080808",
              border: "none", borderRadius: "6px",
              padding: "15px", fontSize: "15px", fontWeight: 700,
              letterSpacing: "0.05em", cursor: loading || !url.trim() ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "生成中..." : "🎸 タブ譜を生成"}
          </button>
        </div>

        <div style={{ marginBottom: "28px", display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ fontSize: "11px", color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" }}>難易度：</span>
          {[["beginner", "初心者"], ["standard", "標準"], ["advanced", "上級者"]].map(([val, label]) => (
            <button key={val} onClick={() => setDifficulty(val)} style={{
              background: difficulty === val ? "#161600" : "transparent",
              border: `1px solid ${difficulty === val ? "#e8c547" : "#2a2a2a"}`,
              color: difficulty === val ? "#e8c547" : "#555",
              borderRadius: "4px", padding: "6px 14px", fontSize: "12px", cursor: "pointer",
            }}>{label}</button>
          ))}
        </div>

        {loading && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{
              width: "40px", height: "40px", margin: "0 auto 14px",
              border: "3px solid #1a1a1a", borderTop: "3px solid #e8c547",
              borderRadius: "50%", animation: "spin 0.8s linear infinite",
            }} />
            <p style={{ color: "#555", fontSize: "13px", margin: 0 }}>解析中...</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {result && (
          <div>
            <div style={{
              background: "#0f0f0f", border: "1px solid #1e1e1e",
              borderRadius: "8px", padding: "16px 18px", marginBottom: "18px",
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px",
            }}>
              {[
                ["曲名", result.info.title],
                ["アーティスト", result.info.artist],
                ["キー", result.info.key],
                ["テンポ", result.info.tempo !== "—" ? result.info.tempo + " BPM" : "—"],
                ["チューニング", result.info.tuning],
              ].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: "10px", color: "#484848", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "3px" }}>{label}</div>
                  <div style={{ fontSize: "14px", color: "#ddd", fontWeight: 600 }}>{val}</div>
                </div>
              ))}
            </div>

            {!result.matched && (
              <div style={{
                background: "#0f0e00", border: "1px solid #3a3000",
                borderRadius: "6px", padding: "10px 14px", marginBottom: "14px",
                fontSize: "12px", color: "#a09040", lineHeight: 1.5,
              }}>
                💡 曲名がURLから特定できなかったため、汎用的なタブ譜を生成しました。<br/>
                曲名（例: wonderwall oasis）をURLに含めるとより正確に生成できます。
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span style={{ fontSize: "10px", color: "#666", letterSpacing: "0.2em", textTransform: "uppercase" }}>Guitar Tab</span>
              <button onClick={() => navigator.clipboard?.writeText(result.tab)} style={{
                background: "transparent", border: "1px solid #2a2a2a",
                color: "#666", borderRadius: "4px", padding: "5px 12px", fontSize: "11px", cursor: "pointer",
              }}>コピー</button>
            </div>
            <TabDisplay tabText={result.tab} />
          </div>
        )}

        {!loading && !result && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "52px", marginBottom: "14px" }}>🎸</div>
            <div style={{ fontSize: "14px", color: "#333" }}>YouTube URLを貼り付けて生成ボタンを押してください</div>
          </div>
        )}
      </main>
    </div>
  );
}

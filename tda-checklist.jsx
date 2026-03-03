import { useState } from "react";

const checklistData = [
  {
    tf: "WEEKLY",
    label: "W",
    color: "#C9A84C",
    bg: "#1a1508",
    border: "#C9A84C",
    role: "The CEO — Direction & Destination",
    items: [
      { id: "w1", text: "Identify current market structure (Bullish / Bearish BOS)" },
      { id: "w2", text: "Mark the next Draw on Liquidity (buy-side or sell-side)" },
      { id: "w3", text: "Identify any major unmitigated Order Blocks or FVGs" },
      { id: "w4", text: "Note any Premium / Discount zones (Fibonacci 50% level)" },
    ],
    output: "Weekly Bias",
    outputOptions: ["BULLISH", "BEARISH", "NEUTRAL"],
  },
  {
    tf: "DAILY",
    label: "D",
    color: "#6EAED1",
    bg: "#06111a",
    border: "#6EAED1",
    role: "The Manager — Confirm Bias & Find POI",
    items: [
      { id: "d1", text: "Does Daily structure AGREE with Weekly bias?" },
      { id: "d2", text: "Identify nearest Point of Interest (OB / FVG) in bias direction" },
      { id: "d3", text: "Mark major liquidity pools (swing highs/lows)" },
      { id: "d4", text: "Is price approaching or inside the Daily POI?" },
    ],
    output: "Daily Confirms Weekly?",
    outputOptions: ["YES ✓", "NO ✗", "WAIT"],
  },
  {
    tf: "H4",
    label: "4H",
    color: "#A78BFA",
    bg: "#0e0a1a",
    border: "#A78BFA",
    role: "The Supervisor — Refine & Watch for Shift",
    items: [
      { id: "h41", text: "Zoom into Daily POI — has price tapped the zone?" },
      { id: "h42", text: "Is there a CHoCH on H4 signaling end of retracement?" },
      { id: "h43", text: "Identify fresh H4 OB or FVG created after the CHoCH" },
      { id: "h44", text: "Confirm no major H4 structure opposing your bias above/below" },
    ],
    output: "H4 CHoCH Confirmed?",
    outputOptions: ["YES ✓", "NO ✗", "WAIT"],
  },
  {
    tf: "H1",
    label: "1H",
    color: "#34D399",
    bg: "#041210",
    border: "#34D399",
    role: "The Team Lead — Entry Zone",
    items: [
      { id: "h11", text: "Is there a BOS on H1 confirming bullish/bearish momentum?" },
      { id: "h12", text: "Identify the last H1 Order Block or FVG before the BOS" },
      { id: "h13", text: "Is the H1 POI inside (or confluent with) the H4 zone?" },
      { id: "h14", text: "Mark your precise entry zone on H1" },
    ],
    output: "H1 Entry Zone Defined?",
    outputOptions: ["YES ✓", "NO ✗", "WAIT"],
  },
  {
    tf: "15M / 5M",
    label: "LTF",
    color: "#FB923C",
    bg: "#160b02",
    border: "#FB923C",
    role: "The Worker — Pull the Trigger",
    items: [
      { id: "l1", text: "Price has retraced into the H1 OB / FVG zone" },
      { id: "l2", text: "CHoCH visible on 15M or 5M (first reversal sign)" },
      { id: "l3", text: "BOS on 15M / 5M confirms entry direction" },
      { id: "l4", text: "Entry on retest of 5M/15M OB formed after BOS" },
    ],
    output: "Entry Signal?",
    outputOptions: ["TRIGGERED ✓", "WAITING", "INVALID"],
  },
  {
    tf: "RISK",
    label: "R",
    color: "#F87171",
    bg: "#160404",
    border: "#F87171",
    role: "Trade Management — Before You Click",
    items: [
      { id: "r1", text: "Stop Loss placed below/above the entry OB (invalidation point)" },
      { id: "r2", text: "Take Profit set at next liquidity target (minimum 1:2 RR)" },
      { id: "r3", text: "Position size calculated (max 1–2% account risk)" },
      { id: "r4", text: "At least 3 timeframes in confluence — if not, DO NOT ENTER" },
    ],
    output: "Ready to Execute?",
    outputOptions: ["EXECUTE ✓", "STAND DOWN ✗"],
  },
];

export default function TDAChecklist() {
  const [checked, setChecked] = useState({});
  const [biases, setBiases] = useState({});
  const [activeSection, setActiveSection] = useState(null);
  const [tradeNote, setTradeNote] = useState("");
  const [pair, setPair] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [reset, setReset] = useState(false);

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setBias = (tf, val) => {
    setBiases((prev) => ({ ...prev, [tf]: val }));
  };

  const getProgress = (items) => {
    const done = items.filter((i) => checked[i.id]).length;
    return { done, total: items.length, pct: Math.round((done / items.length) * 100) };
  };

  const totalItems = checklistData.flatMap((s) => s.items).length;
  const totalDone = checklistData.flatMap((s) => s.items).filter((i) => checked[i.id]).length;
  const overallPct = Math.round((totalDone / totalItems) * 100);

  const handleReset = () => {
    setChecked({});
    setBiases({});
    setTradeNote("");
    setPair("");
    setDate(new Date().toISOString().split("T")[0]);
    setReset(true);
    setTimeout(() => setReset(false), 300);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      fontFamily: "'Courier New', monospace",
      color: "#e5e5e5",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)",
        borderBottom: "1px solid #2a2a2a",
        padding: "28px 32px 20px",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 6, color: "#666", marginBottom: 4 }}>PRE-TRADE PROTOCOL</div>
              <h1 style={{
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 3,
                color: "#fff",
                margin: 0,
                textTransform: "uppercase",
              }}>Top Down Analysis</h1>
              <div style={{ fontSize: 11, color: "#C9A84C", letterSpacing: 4, marginTop: 3 }}>CHECKLIST v1.0 — FOREX & INDICES</div>
            </div>
            {/* Overall Progress */}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: overallPct === 100 ? "#34D399" : "#fff", lineHeight: 1 }}>
                {overallPct}<span style={{ fontSize: 16, color: "#666" }}>%</span>
              </div>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: 2 }}>{totalDone}/{totalItems} CHECKS</div>
              <div style={{
                marginTop: 6,
                height: 4,
                width: 120,
                background: "#1e1e1e",
                borderRadius: 2,
                overflow: "hidden",
                marginLeft: "auto",
              }}>
                <div style={{
                  height: "100%",
                  width: `${overallPct}%`,
                  background: overallPct === 100 ? "#34D399" : "linear-gradient(90deg, #C9A84C, #FB923C)",
                  borderRadius: 2,
                  transition: "width 0.4s ease",
                }} />
              </div>
            </div>
          </div>

          {/* Trade Info Row */}
          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <input
              value={pair}
              onChange={(e) => setPair(e.target.value.toUpperCase())}
              placeholder="PAIR / INSTRUMENT"
              style={{
                background: "#141414",
                border: "1px solid #2a2a2a",
                color: "#fff",
                padding: "7px 12px",
                fontSize: 12,
                letterSpacing: 2,
                fontFamily: "inherit",
                outline: "none",
                width: 180,
              }}
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                background: "#141414",
                border: "1px solid #2a2a2a",
                color: "#888",
                padding: "7px 12px",
                fontSize: 12,
                fontFamily: "inherit",
                outline: "none",
              }}
            />
            <button
              onClick={handleReset}
              style={{
                background: "transparent",
                border: "1px solid #2a2a2a",
                color: "#555",
                padding: "7px 16px",
                fontSize: 11,
                letterSpacing: 2,
                fontFamily: "inherit",
                cursor: "pointer",
                marginLeft: "auto",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.target.style.borderColor = "#F87171"; e.target.style.color = "#F87171"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "#2a2a2a"; e.target.style.color = "#555"; }}
            >
              ↺ RESET
            </button>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 16px 40px" }}>
        {checklistData.map((section, idx) => {
          const { done, total, pct } = getProgress(section.items);
          const isOpen = activeSection === idx;
          const complete = done === total;

          return (
            <div key={section.tf} style={{
              marginBottom: 12,
              border: `1px solid ${complete ? section.color + "60" : "#1e1e1e"}`,
              background: complete ? section.bg : "#0f0f0f",
              transition: "all 0.3s ease",
              overflow: "hidden",
            }}>
              {/* Section Header */}
              <div
                onClick={() => setActiveSection(isOpen ? null : idx)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 20px",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                {/* TF Badge */}
                <div style={{
                  width: 42,
                  height: 42,
                  border: `2px solid ${section.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 900,
                  color: section.color,
                  letterSpacing: 1,
                  flexShrink: 0,
                  background: complete ? section.color + "20" : "transparent",
                }}>
                  {section.label}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", letterSpacing: 2 }}>{section.tf}</span>
                    {complete && <span style={{ fontSize: 10, color: section.color, letterSpacing: 2 }}>✓ COMPLETE</span>}
                  </div>
                  <div style={{ fontSize: 10, color: "#555", letterSpacing: 1, marginTop: 2 }}>{section.role}</div>
                </div>

                {/* Progress bar */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <div style={{ width: 60, height: 3, background: "#1e1e1e", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: `${pct}%`,
                      background: section.color,
                      transition: "width 0.3s ease",
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: "#555", width: 32, textAlign: "right" }}>{done}/{total}</span>
                  <span style={{ color: "#444", fontSize: 12, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>▼</span>
                </div>
              </div>

              {/* Section Body */}
              {isOpen && (
                <div style={{ padding: "0 20px 20px", borderTop: `1px solid #1a1a1a` }}>
                  <div style={{ paddingTop: 16 }}>
                    {section.items.map((item, i) => (
                      <div
                        key={item.id}
                        onClick={() => toggle(item.id)}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          padding: "10px 12px",
                          marginBottom: 6,
                          cursor: "pointer",
                          background: checked[item.id] ? section.color + "10" : "#141414",
                          border: `1px solid ${checked[item.id] ? section.color + "40" : "#1e1e1e"}`,
                          transition: "all 0.2s",
                        }}
                      >
                        <div style={{
                          width: 18,
                          height: 18,
                          border: `1.5px solid ${checked[item.id] ? section.color : "#333"}`,
                          background: checked[item.id] ? section.color : "transparent",
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginTop: 1,
                          transition: "all 0.2s",
                        }}>
                          {checked[item.id] && <span style={{ color: "#000", fontSize: 11, fontWeight: 900 }}>✓</span>}
                        </div>
                        <span style={{
                          fontSize: 12,
                          color: checked[item.id] ? "#888" : "#ccc",
                          letterSpacing: 0.5,
                          lineHeight: 1.5,
                          textDecoration: checked[item.id] ? "line-through" : "none",
                          transition: "all 0.2s",
                        }}>
                          {item.text}
                        </span>
                      </div>
                    ))}

                    {/* Bias Output Selector */}
                    <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10, color: "#555", letterSpacing: 2 }}>{section.output}:</span>
                      {section.outputOptions.map((opt) => (
                        <button
                          key={opt}
                          onClick={(e) => { e.stopPropagation(); setBias(section.tf, opt); }}
                          style={{
                            background: biases[section.tf] === opt ? section.color + "30" : "transparent",
                            border: `1px solid ${biases[section.tf] === opt ? section.color : "#2a2a2a"}`,
                            color: biases[section.tf] === opt ? section.color : "#555",
                            padding: "5px 12px",
                            fontSize: 10,
                            letterSpacing: 1.5,
                            fontFamily: "inherit",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Confluence Score */}
        <div style={{
          margin: "24px 0 16px",
          padding: "20px",
          background: "#0f0f0f",
          border: "1px solid #1e1e1e",
        }}>
          <div style={{ fontSize: 10, letterSpacing: 4, color: "#555", marginBottom: 12 }}>CONFLUENCE SUMMARY</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
            {checklistData.slice(0, 5).map((s) => {
              const { pct } = getProgress(s.items);
              return (
                <div key={s.tf} style={{
                  flex: 1,
                  minWidth: 80,
                  textAlign: "center",
                  padding: "10px 6px",
                  background: pct === 100 ? s.color + "15" : "#141414",
                  border: `1px solid ${pct === 100 ? s.color + "50" : "#1e1e1e"}`,
                }}>
                  <div style={{ fontSize: 10, color: pct === 100 ? s.color : "#444", letterSpacing: 2 }}>{s.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: pct === 100 ? s.color : "#333", marginTop: 4 }}>
                    {pct === 100 ? "✓" : "○"}
                  </div>
                  {biases[s.tf] && (
                    <div style={{ fontSize: 9, color: s.color, letterSpacing: 1, marginTop: 4, opacity: 0.8 }}>
                      {biases[s.tf]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Rule reminder */}
          <div style={{
            padding: "12px 16px",
            background: overallPct >= 80 ? "#34D39910" : "#F8717110",
            border: `1px solid ${overallPct >= 80 ? "#34D39940" : "#F8717140"}`,
            fontSize: 11,
            color: overallPct >= 80 ? "#34D399" : "#F87171",
            letterSpacing: 1.5,
            textAlign: "center",
          }}>
            {overallPct === 100
              ? "✓ ALL CHECKS PASSED — YOU MAY EXECUTE"
              : overallPct >= 75
              ? "⚡ ALMOST READY — COMPLETE REMAINING CHECKS"
              : overallPct >= 50
              ? "⚠ INCOMPLETE — DO NOT ENTER YET"
              : "✗ NOT READY — CONTINUE ANALYSIS FIRST"}
          </div>
        </div>

        {/* Trade Notes */}
        <div style={{ border: "1px solid #1e1e1e", background: "#0f0f0f" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #1a1a1a", fontSize: 10, letterSpacing: 4, color: "#555" }}>
            TRADE NOTES & NARRATIVE
          </div>
          <textarea
            value={tradeNote}
            onChange={(e) => setTradeNote(e.target.value)}
            placeholder={"Write your trade story here...\n\nE.g. Weekly is bullish targeting buy-side liquidity at 1.0950. Daily confirmed with bullish BOS, there is a clean OB at 1.0820. H4 tapped the zone and printed a CHoCH. H1 BOS confirmed..."}
            style={{
              width: "100%",
              minHeight: 120,
              background: "transparent",
              border: "none",
              color: "#888",
              fontFamily: "inherit",
              fontSize: 12,
              padding: "14px 16px",
              resize: "vertical",
              outline: "none",
              lineHeight: 1.8,
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginTop: 24, textAlign: "center", fontSize: 10, color: "#2a2a2a", letterSpacing: 3 }}>
          PATIENCE IS THE EDGE — NEVER SKIP STEPS
        </div>
      </div>
    </div>
  );
}

import { theme } from "./styles/theme";
import { checklistData } from "./data/checklistData";
import { useChecklist } from "./hooks/useChecklist";
import { useTradeData } from "./hooks/useTradeData";
import { Header } from "./components/Header";
import { ChecklistSection } from "./components/ChecklistSection";
import { ConfluenceScore } from "./components/ConfluenceScore";
import { TradeNotes } from "./components/TradeNotes";
import { TradeHistory } from "./components/TradeHistory";
import { Dashboard } from "./components/Dashboard";
import { Footer } from "./components/Footer";

export default function TDAChecklist() {
  const {
    checked,
    toggle,
    biases,
    setBias,
    activeSection,
    setActiveSection,
    tradeNote,
    setTradeNote,
    pair,
    setPair,
    date,
    setDate,
    getProgress,
    getTotalProgress,
    handleReset,
  } = useChecklist();

  const {
    trades,
    saveTrade,
    deleteTrade,
    exportAsJSON,
    exportAsCSV,
  } = useTradeData();

  const { totalDone, totalItems, overallPct } = getTotalProgress();

  const handleSaveTrade = () => {
    if (overallPct === 100) {
      const tradeData = {
        pair,
        date,
        checked,
        biases,
        tradeNote,
      };
      const saved = saveTrade(tradeData);
      if (saved) {
        // Reset after saving
        handleReset();
        alert("Trade saved successfully!");
      }
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.colors.background,
        fontFamily: theme.fonts.family,
        color: theme.colors.text,
        padding: 0,
      }}
    >
      {/* Header */}
      <Header
        pair={pair}
        setPair={setPair}
        date={date}
        setDate={setDate}
        overallPct={overallPct}
        totalDone={totalDone}
        totalItems={totalItems}
        onReset={handleReset}
        onSaveTrade={handleSaveTrade}
        onExportJSON={exportAsJSON}
        onExportCSV={exportAsCSV}
        tradeCount={trades.length}
      />

      {/* Main Content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: `${theme.spacing.xxl}px ${theme.spacing.md}px ${theme.spacing.xxxxl}px` }}>
        {/* Checklist Sections */}
        {checklistData.map((section, idx) => (
          <ChecklistSection
            key={section.tf}
            section={section}
            isOpen={activeSection === idx}
            onToggle={() => setActiveSection(activeSection === idx ? null : idx)}
            progress={getProgress(section.items)}
            checked={checked}
            onToggleItem={toggle}
            biases={biases}
            onSetBias={setBias}
          />
        ))}

        {/* Confluence Score */}
        <ConfluenceScore
          overallPct={overallPct}
          getProgress={getProgress}
          biases={biases}
        />

        {/* Trade Notes */}
        <TradeNotes
          value={tradeNote}
          onChange={(e) => setTradeNote(e.target.value)}
        />

        {/* Dashboard */}
        <Dashboard trades={trades} />

        {/* Trade History */}
        <TradeHistory
          trades={trades}
          onDelete={deleteTrade}
        />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

import { useState, useCallback } from "react";

const TRADES_KEY = "tda_trades";

export function useTradeData() {
  const [trades, setTrades] = useState(() => {
    try {
      const saved = localStorage.getItem(TRADES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveTrade = useCallback((tradeData) => {
    try {
      const newTrade = {
        id: Date.now(),
        savedAt: new Date().toISOString(),
        ...tradeData,
      };
      const updated = [newTrade, ...trades];
      localStorage.setItem(TRADES_KEY, JSON.stringify(updated));
      setTrades(updated);
      return newTrade;
    } catch (error) {
      console.error("Failed to save trade:", error);
      return null;
    }
  }, [trades]);

  const deleteTrade = useCallback((id) => {
    try {
      const updated = trades.filter((trade) => trade.id !== id);
      localStorage.setItem(TRADES_KEY, JSON.stringify(updated));
      setTrades(updated);
    } catch (error) {
      console.error("Failed to delete trade:", error);
    }
  }, [trades]);

  const exportAsJSON = useCallback(() => {
    try {
      const dataStr = JSON.stringify(trades, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `trading-checklist-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to export JSON:", error);
    }
  }, [trades]);

  const exportAsCSV = useCallback(() => {
    try {
      let csv = "Date,Pair,Weekly,Daily,H4,H1,LTF,Risk,Trade Notes\n";
      
      trades.forEach((trade) => {
        const notes = (trade.tradeNote || "").replace(/"/g, '""').replace(/\n/g, " ");
        csv += [
          trade.date,
          trade.pair || "",
          trade.biases?.WEEKLY || "",
          trade.biases?.DAILY || "",
          trade.biases?.H4 || "",
          trade.biases?.H1 || "",
          trade.biases?.["15M / 5M"] || "",
          trade.biases?.RISK || "",
          `"${notes}"`,
        ].join(",");
        csv += "\n";
      });

      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `trading-checklist-${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to export CSV:", error);
    }
  }, [trades]);

  const clearAllTrades = useCallback(() => {
    if (window.confirm("Are you sure? This will delete all saved trades.")) {
      localStorage.removeItem(TRADES_KEY);
      setTrades([]);
    }
  }, []);

  return {
    trades,
    saveTrade,
    deleteTrade,
    exportAsJSON,
    exportAsCSV,
    clearAllTrades,
  };
}

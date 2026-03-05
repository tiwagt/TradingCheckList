import { useState } from "react";
import { checklistData } from "../data/checklistData";

export function useChecklist() {
  const [checked, setChecked] = useState({});
  const [biases, setBiases] = useState({});
  const [activeSection, setActiveSection] = useState(null);
  const [tradeNote, setTradeNote] = useState("");
  const [pair, setPair] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [algoChecked, setAlgoChecked] = useState({});

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setBias = (tf, val) => {
    setBiases((prev) => ({ ...prev, [tf]: val }));
  };

  const toggleAlgo = (id) => {
    setAlgoChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getProgress = (items) => {
    const done = items.filter((i) => checked[i.id]).length;
    return { done, total: items.length, pct: Math.round((done / items.length) * 100) };
  };

  const getTotalProgress = () => {
    const totalItems = checklistData.flatMap((s) => s.items).length;
    const totalDone = checklistData.flatMap((s) => s.items).filter((i) => checked[i.id]).length;
    const overallPct = Math.round((totalDone / totalItems) * 100);
    return { totalDone, totalItems, overallPct };
  };

  const resetAlgoValidator = () => {
    setAlgoChecked({});
  };

  const handleReset = () => {
    setChecked({});
    setBiases({});
    setTradeNote("");
    setPair("");
    setDate(new Date().toISOString().split("T")[0]);
    setAlgoChecked({});
  };

  return {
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
    algoChecked,
    toggleAlgo,
    resetAlgoValidator,
  };
}

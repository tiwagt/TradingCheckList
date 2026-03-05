export const algoConditions = [
  {
    id: "ac1",
    label: "Appears at a valid POI",
    explanation:
      "Think of this like asking: was there a reason for price to react at this exact spot? If you had already identified this level on your chart before the candle appeared, it is valid. If you are noticing the level only because the candle appeared, it is not valid.",
  },
  {
    id: "ac2",
    label: "Preceded by a liquidity sweep",
    explanation:
      "Before the real move, the algorithm first tricks retail traders into the wrong direction — spiking price to hit their stop losses. Look for a sharp move just before the algo candle that briefly goes beyond the last high or low, then immediately reverses. That spike is the liquidity sweep.",
  },
  {
    id: "ac3",
    label: "Leaves a Fair Value Gap (FVG)",
    explanation:
      "Look at the candle before the algo candle and the candle after it. If there is a visible gap or empty space between them that price did not trade through, that is your Fair Value Gap. It means the move was so strong that the market skipped over those prices — a sign of true institutional force.",
  },
  {
    id: "ac4",
    label: "Causes a BOS or CHoCH",
    explanation:
      "The algo candle must break something meaningful on your chart. Either it breaks the last significant high or low (BOS — the trend continues) or it is the first candle to move in the opposite direction after a series of candles going one way (CHoCH — a reversal is starting). If it breaks nothing, ignore it.",
  },
  {
    id: "ac5",
    label: "Aligns with the higher timeframe bias",
    explanation:
      "Ask yourself one simple question before doing anything: is this candle going in the same direction my Weekly and Daily told me to go? If your higher timeframes are bullish and this candle is bullish — valid. If your higher timeframes are bullish but this candle is bearish — ignore it. Always trade with the river, never against it.",
  },
];

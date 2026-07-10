/** Formatting helpers shared across the UI. */

/** Format a 1–5 score to two decimal places, e.g. 4.3 → "4.30". */
export const formatScore = (value: number): string => value.toFixed(2);

/** Zero-pad a rank number, e.g. 1 → "01". */
export const formatRank = (rank: number): string =>
  String(rank).padStart(2, "0");

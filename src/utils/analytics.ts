import { Decision } from "../types/decision";

export const calculateAccuracy = (decisions: Decision[]) => {
  const valid = decisions.filter(
    (d) => d.result === "success" || d.result === "failure"
  );
  if (valid.length === 0) return 0;

  const success = valid.filter((d) => d.result === "success").length;
  return Math.round((success / valid.length) * 100);
};

export const calculateOverconfidence = (decisions: Decision[]) => {
  const valid = decisions.filter(
    (d) => d.result === "success" || d.result === "failure"
  );
  if (valid.length === 0) return 0;

  const avgConfidence =
    valid.reduce((sum, d) => sum + d.confidence, 0) / valid.length;

  const accuracy = calculateAccuracy(valid);
  return Math.round(avgConfidence - accuracy);
};

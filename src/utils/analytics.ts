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

export const calculateSuccessRateByWeekday = (
  decisions: Decision[]
) => {
  // 日〜土
  const successByDay = [0, 0, 0, 0, 0, 0, 0];

  // 分母：resultが確定している全決断
  const decided = decisions.filter(
    (d) => d.result === "success" || d.result === "failure"
  );

  const totalDecided = decided.length;

  if (totalDecided === 0) {
    return successByDay;
  }

  decided.forEach((d) => {
    if (d.result === "success") {
      const day = new Date(d.created_at).getDay();
      successByDay[day] += 1;
    }
  });

  // 割合に変換（%）
  return successByDay.map(
    (count) => (count / totalDecided) * 100
  );
};

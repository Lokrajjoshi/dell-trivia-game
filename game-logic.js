export function isCorrectAnswer(question, selectedOption) {
  return Boolean(
    question &&
      Array.isArray(question.options) &&
      question.options.includes(selectedOption) &&
      question.answer === selectedOption,
  );
}

export function normalizeLeaderboard(value) {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (entry) =>
        entry &&
        typeof entry.name === "string" &&
        Number.isSafeInteger(entry.score) &&
        entry.score >= 0,
    )
    .map((entry) => ({
      name: entry.name.trim().slice(0, 40) || "Player",
      score: entry.score,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

export function readLeaderboard(storage) {
  try {
    return normalizeLeaderboard(JSON.parse(storage.getItem("leaderboard") ?? "[]"));
  } catch {
    return [];
  }
}

export function addLeaderboardResult(entries, name, score) {
  if (!Number.isSafeInteger(score) || score < 0) {
    return normalizeLeaderboard(entries);
  }

  const safeName = typeof name === "string" ? name.trim().slice(0, 40) : "";
  return normalizeLeaderboard([
    ...normalizeLeaderboard(entries),
    { name: safeName || "Player", score },
  ]);
}

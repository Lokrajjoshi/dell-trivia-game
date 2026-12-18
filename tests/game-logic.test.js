import test from "node:test";
import assert from "node:assert/strict";
import {
  addLeaderboardResult,
  isCorrectAnswer,
  normalizeLeaderboard,
  readLeaderboard,
} from "../game-logic.js";

const question = { options: ["A", "B"], answer: "B" };

test("answer validation accepts only a listed correct option", () => {
  assert.equal(isCorrectAnswer(question, "B"), true);
  assert.equal(isCorrectAnswer(question, "A"), false);
  assert.equal(isCorrectAnswer(question, "C"), false);
});

test("invalid question data cannot be scored as correct", () => {
  assert.equal(isCorrectAnswer(null, "B"), false);
  assert.equal(isCorrectAnswer({ answer: "B" }, "B"), false);
});

test("leaderboard entries are validated, sorted and limited to five", () => {
  const entries = [
    { name: "one", score: 1 },
    { name: "five", score: 5 },
    { name: "bad score", score: "99" },
    null,
    { name: "two", score: 2 },
    { name: "four", score: 4 },
    { name: "three", score: 3 },
    { name: "six", score: 6 },
  ];
  assert.deepEqual(
    normalizeLeaderboard(entries).map((entry) => entry.score),
    [6, 5, 4, 3, 2],
  );
});

test("leaderboard names are bounded and blank names get a fallback", () => {
  const entries = normalizeLeaderboard([
    { name: "   ", score: 2 },
    { name: "x".repeat(60), score: 1 },
  ]);
  assert.equal(entries[0].name, "Player");
  assert.equal(entries[1].name.length, 40);
});

test("malformed local storage safely produces an empty leaderboard", () => {
  assert.deepEqual(readLeaderboard({ getItem: () => "{broken" }), []);
});

test("adding a score does not mutate the current leaderboard", () => {
  const existing = [{ name: "First", score: 5 }];
  const updated = addLeaderboardResult(existing, "  <img src=x>  ", 6);
  assert.equal(existing.length, 1);
  assert.deepEqual(updated, [
    { name: "<img src=x>", score: 6 },
    { name: "First", score: 5 },
  ]);
});

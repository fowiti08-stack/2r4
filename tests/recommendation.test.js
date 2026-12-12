import test from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../recommendation.js";

test("small lean system favors a monolith", () => {
  const matches = recommend({
    team: "small",
    scale: "small",
    availability: "standard",
    consistency: "strong",
    traffic: "steady",
    budget: "lean",
    experience: "starter",
    change: "slow"
  });
  assert.equal(matches[0].id, "monolith");
});

test("large expert team favors microservices", () => {
  const matches = recommend({
    team: "large",
    scale: "very-large",
    availability: "critical",
    consistency: "mixed",
    traffic: "variable",
    budget: "flexible",
    experience: "expert",
    change: "frequent"
  });
  assert.equal(matches[0].id, "microservices");
});

test("bursty serverless workloads favor serverless", () => {
  const matches = recommend({
    team: "small",
    scale: "medium",
    availability: "high",
    consistency: "eventual",
    traffic: "spiky",
    budget: "lean",
    experience: "experienced",
    change: "frequent"
  });
  assert.equal(matches[0].id, "serverless");
});

test("results are sorted from highest to lowest fit", () => {
  const matches = recommend({
    team: "medium",
    scale: "medium",
    availability: "high",
    consistency: "mixed",
    traffic: "steady",
    budget: "moderate",
    experience: "experienced",
    change: "steady"
  });
  assert.equal(matches.length, 5);
  for (let index = 1; index < matches.length; index += 1) {
    assert.ok(matches[index - 1].score >= matches[index].score);
  }
});

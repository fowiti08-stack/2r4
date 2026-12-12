# 2r4 System Design Recommender

A dependency-free web tool that helps engineers choose a starting architecture
for a new software system. It asks about team size, scale, availability,
consistency, traffic patterns, budget, and operational experience, then ranks
five practical architecture patterns.

## Run locally

Open `index.html` directly in a browser, or serve the repository:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Features

- Weighted recommendations for modular monolith, microservices, serverless,
  event-driven, and single-process monolith architectures
- Top-three results with fit explanations, trade-offs, and suggested components
- Focused follow-up questions for the recommended design
- Responsive interface with no account, API, or build step
- Plain-JavaScript recommendation engine that can be tested independently

## Test

The recommendation engine uses Node's built-in test runner:

```bash
npm test
```

## Notes

This tool provides an informed starting point, not a guarantee. Validate the
recommended pattern against real traffic, latency, compliance, security, and
failure-recovery requirements.

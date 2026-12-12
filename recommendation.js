export const profiles = [
  {
    id: "monolith",
    name: "Single-process monolith",
    summary: "One deployable application with a well-defined module boundary.",
    fit: "Fastest path to launch for a small system or product in search of product-market fit.",
    components: ["One application process", "Relational database", "Background job queue", "Managed hosting"],
    questions: ["Can modules share a database safely?", "What defines the first deployment unit?", "When will scale justify separation?"],
    scores: { team: { small: 18, medium: 8, large: -8 }, scale: { small: 18, medium: 8, large: -10, "very-large": -16 }, availability: { standard: 12, high: 4, critical: -8 }, consistency: { strong: 14, mixed: 8, eventual: 2 }, traffic: { steady: 12, variable: 4, spiky: -4 }, budget: { lean: 18, moderate: 8, flexible: 0 }, experience: { starter: 16, experienced: 8, expert: 2 }, change: { slow: 12, steady: 8, frequent: 0 } }
  },
  {
    id: "modular-monolith",
    name: "Modular monolith",
    summary: "One deployable application divided into strongly isolated domain modules.",
    fit: "A balanced default for most growing products with a shared operational baseline.",
    components: ["Domain modules", "Relational database", "Internal module APIs", "One CI/CD pipeline", "Observability"],
    questions: ["Where are module boundaries?", "Can modules avoid cyclic dependencies?", "Which module may become independent later?"],
    scores: { team: { small: 10, medium: 18, large: 8 }, scale: { small: 12, medium: 18, large: 8, "very-large": 0 }, availability: { standard: 10, high: 16, critical: 8 }, consistency: { strong: 18, mixed: 14, eventual: 8 }, traffic: { steady: 16, variable: 14, spiky: 6 }, budget: { lean: 16, moderate: 18, flexible: 8 }, experience: { starter: 12, experienced: 18, expert: 14 }, change: { slow: 10, steady: 18, frequent: 12 } }
  },
  {
    id: "microservices",
    name: "Microservices",
    summary: "Independent services that can be deployed and scaled around team boundaries.",
    fit: "Suitable when organizational scale or independent scaling genuinely demands separation.",
    components: ["Service mesh or gateway", "Independent services", "Event or API contracts", "Distributed tracing", "Platform automation"],
    questions: ["Which ownership boundary is stable?", "Can the team operate distributed failures?", "What platform capabilities are already available?"],
    scores: { team: { small: -12, medium: 4, large: 22 }, scale: { small: -12, medium: 2, large: 16, "very-large": 22 }, availability: { standard: 0, high: 12, critical: 22 }, consistency: { strong: 2, mixed: 14, eventual: 16 }, traffic: { steady: 4, variable: 16, spiky: 14 }, budget: { lean: -12, moderate: 6, flexible: 20 }, experience: { starter: -14, experienced: 8, expert: 22 }, change: { slow: -8, steady: 8, frequent: 22 } }
  },
  {
    id: "serverless",
    name: "Serverless",
    summary: "Managed functions and services that scale per demand and reduce operations.",
    fit: "Strong for event-shaped workloads, small teams, and highly variable traffic.",
    components: ["Managed functions", "Managed queue", "Managed database", "API gateway", "Function observability"],
    questions: ["Are cold starts acceptable?", "What are lock-in and data-transfer costs?", "Can workloads stay short and stateless?"],
    scores: { team: { small: 18, medium: 12, large: 2 }, scale: { small: 14, medium: 16, large: 12, "very-large": 8 }, availability: { standard: 8, high: 12, critical: 10 }, consistency: { strong: 6, mixed: 14, eventual: 16 }, traffic: { steady: 8, variable: 18, spiky: 18 }, budget: { lean: 18, moderate: 16, flexible: 10 }, experience: { starter: 8, experienced: 16, expert: 12 }, change: { slow: 6, steady: 12, frequent: 16 } }
  },
  {
    id: "event-driven",
    name: "Event-driven architecture",
    summary: "Services communicate through durable events and asynchronous workflows.",
    fit: "Useful when workflows cross domains, arrive unpredictably, or need resilient decoupling.",
    components: ["Durable event broker", "Consumers", "Schema registry", "Dead-letter queues", "End-to-end tracing"],
    questions: ["Can failures be retried safely?", "Who owns each event contract?", "How will you replay and deduplicate events?"],
    scores: { team: { small: 0, medium: 10, large: 16 }, scale: { small: 2, medium: 10, large: 18, "very-large": 18 }, availability: { standard: 4, high: 14, critical: 16 }, consistency: { strong: -8, mixed: 12, eventual: 18 }, traffic: { steady: 8, variable: 16, spiky: 18 }, budget: { lean: 2, moderate: 10, flexible: 16 }, experience: { starter: -12, experienced: 10, expert: 18 }, change: { slow: 2, steady: 12, frequent: 18 } }
  }
];

export function recommend(requirements) {
  return profiles
    .map((profile) => {
      const score = Object.entries(requirements).reduce((total, [key, value]) => {
        return total + (profile.scores[key]?.[value] ?? 0);
      }, 0);
      return { ...profile, score };
    })
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

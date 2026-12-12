import { recommend } from "./recommendation.js";

const form = document.querySelector("#requirements");
const results = document.querySelector("#results");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function listItems(items) {
  return items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function render(matches) {
  const [winner, ...others] = matches;
  results.innerHTML = `
    <article class="winner">
      <div class="winner-top">
        <div>
          <p class="eyebrow">Recommended starting point</p>
          <h2>${escapeHtml(winner.name)}</h2>
        </div>
        <span class="score">${winner.score} fit points</span>
      </div>
      <p class="summary">${escapeHtml(winner.summary)} ${escapeHtml(winner.fit)}</p>
      <div class="detail-grid">
        <div>
          <h3>Consider components</h3>
          <ul>${listItems(winner.components)}</ul>
        </div>
        <div>
          <h3>Validate these questions</h3>
          <ul>${listItems(winner.questions)}</ul>
        </div>
      </div>
    </article>
    <div class="rankings" aria-label="Alternative recommendations">
      ${others.map((profile, index) => `
        <article class="rank">
          <span class="rank-number">${index + 2}</span>
          <div>
            <h3>${escapeHtml(profile.name)}</h3>
            <p>${escapeHtml(profile.summary)}</p>
          </div>
          <span class="rank-score">${profile.score} points</span>
        </article>
      `).join("")}
    </div>
  `;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const requirements = Object.fromEntries(new FormData(form));
  render(recommend(requirements));
  results.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

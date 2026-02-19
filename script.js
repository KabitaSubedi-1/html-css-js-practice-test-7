// ====== Data: edit your projects here ======
const PROJECTS = [
  {
    title: "React UI Project",
    desc: "A responsive UI with navbar, cards, and clean layout.",
    tags: ["react", "ui"],
    live: "https://example.com",
    repo: "https://github.com/your-username/your-repo"
  },
  {
    title: "Java Basics Practice",
    desc: "Small programs: if-else, loops, arrays, functions.",
    tags: ["java", "practice"],
    live: "",
    repo: "https://github.com/your-username/java-practice"
  },
  {
    title: "Fake Review Detection",
    desc: "ML/NLP idea project: classify fake vs genuine reviews.",
    tags: ["ml", "nlp", "python"],
    live: "",
    repo: "https://github.com/your-username/fake-review-detection"
  }
];

// ====== Helpers ======
const $ = (sel) => document.querySelector(sel);
const escapeHtml = (str) =>
  str.replaceAll("&", "&amp;")
     .replaceAll("<", "&lt;")
     .replaceAll(">", "&gt;")
     .replaceAll('"', "&quot;")
     .replaceAll("'", "&#039;");

// ====== Theme ======
const THEME_KEY = "site_theme";
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeBtn").textContent = theme === "dark" ? "☀️" : "🌙";
}
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}
$("#themeBtn").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

// ====== Mobile menu ======
$("#menuBtn").addEventListener("click", () => {
  const links = $("#navLinks");
  const isOpen = links.classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (e) => {
  const links = $("#navLinks");
  const btn = $("#menuBtn");
  if (!links.contains(e.target) && !btn.contains(e.target)) {
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
});

// ====== Render Projects ======
function renderTagOptions() {
  const allTags = new Set();
  PROJECTS.forEach(p => p.tags.forEach(t => allTags.add(t)));
  const tagsSorted = ["all", ...Array.from(allTags).sort()];

  $("#tagSelect").innerHTML = tagsSorted
    .map(t => `<option value="${t}">${t === "all" ? "All tags" : t}</option>`)
    .join("");
}

function projectCard(p) {
  const tags = p.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("");
  const liveBtn = p.live
    ? `<a class="btn" target="_blank" rel="noopener" href="${p.live}">Live</a>`
    : "";
  const repoBtn = p.repo
    ? `<a class="btn primary" target="_blank" rel="noopener" href="${p.repo}">Repo</a>`
    : "";

  return `
    <article class="card project">
      <div class="project-top">
        <h3>${escapeHtml(p.title)}</h3>
        <span class="tag">${escapeHtml(p.tags[0] || "project")}</span>
      </div>
      <p>${escapeHtml(p.desc)}</p>
      <div class="tags">${tags}</div>
      <div class="project-actions">
        ${liveBtn}
        ${repoBtn}
      </div>
    </article>
  `;
}

function renderProjects() {
  const q = ($("#searchInput").value || "").trim().toLowerCase();
  const selectedTag = $("#tagSelect").value;

  const filtered = PROJECTS.filter(p => {
    const matchQuery =
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q));

    const matchTag = selectedTag === "all" || p.tags.includes(selectedTag);
    return matchQuery && matchTag;
  });

  $("#projectsGrid").innerHTML = filtered.map(projectCard).join("") ||
    `<div class="card"><b>No projects found.</b><p class="section-subtitle">Try another search.</p></div>`;

  $("#projectCount").textContent = String(PROJECTS.length);
  renderFeatured(filtered);
}

function renderFeatured(list) {
  const top = (list.length ? list : PROJECTS).slice(0, 3);
  $("#featured").innerHTML = top.map(p => `
    <div class="featured-item">
      <div>
        <b>${escapeHtml(p.title)}</b><br/>
        <span>${escapeHtml(p.desc)}</span>
      </div>
      <span>${escapeHtml((p.tags[0] || "").toUpperCase())}</span>
    </div>
  `).join("");
}

// ====== Contact (mailto) ======
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const msg = $("#message").value.trim();

  if (!name || !email || !msg) return;

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

  // Put your email here:
  const to = "your-email@example.com";

  $("#formHint").textContent = "Opening email app...";
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  setTimeout(() => ($("#formHint").textContent = ""), 2500);
});

// ====== Init ======
function init() {
  initTheme();
  $("#year").textContent = new Date().getFullYear();

  renderTagOptions();
  renderProjects();

  $("#searchInput").addEventListener("input", renderProjects);
  $("#tagSelect").addEventListener("change", renderProjects);
}

init();

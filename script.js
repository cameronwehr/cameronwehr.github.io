// Loads content.json and fills the page. To add a project, edit content.json only.
const $ = (id) => document.getElementById(id);
const esc = (s = "") => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const linkList = (links = []) =>
  links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");

// Each section has a renderer. To add a new section: add a <section> in index.html,
// write a function here, and add it to the `renderers` list.
const renderers = [
  (d) => {
    document.title = `${d.name} | Data Science & Tech Policy`;
    $("brand-name").textContent = d.name;
    $("footer-name").textContent = d.name;
    $("hero-sub").textContent = d.tagline;
    $("cv-btn").href = d.cv;
    $("about-body").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");
    $("focus-list").innerHTML = d.focus.map((f) => `<li>${esc(f)}</li>`).join("");
    $("headshot").alt = `Portrait of ${d.name}`;
  },
  (d) => {
    const tags = [...new Set(d.projects.flatMap((p) => p.tags))].sort();
    const bar = $("filters");
    bar.innerHTML = ["All", ...tags]
      .map((t, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
    const draw = (tag) => {
      $("project-list").innerHTML = d.projects
        .filter((p) => tag === "All" || p.tags.includes(tag))
        .map((p) => `
          <article class="row">
            <div class="meta"><strong>${esc(p.year)}</strong><span>${esc(p.type)}</span></div>
            <div>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.summary)}</p>
              ${p.finding ? `<p class="finding">${esc(p.finding)}</p>` : ""}
              <p class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
              <p class="links">${linkList(p.links)}</p>
            </div>
          </article>`).join("") || "<p>No projects with this tag yet.</p>";
    };
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      draw(b.dataset.tag);
    });
    draw("All");
  },
  (d) => {
    $("timeline").innerHTML = d.experience
      .map((e) => {
        const bullets = (e.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("");
        return `<li>
          <span class="dates">${esc(e.dates)}</span>
          <h3>${esc(e.role)}</h3>
          <p class="org">${esc(e.org)}</p>
          ${e.summary ? `<p>${esc(e.summary)}</p>` : ""}
          ${bullets ? `<ul class="bullets">${bullets}</ul>` : ""}
        </li>`;
      })
      .join("");
  },
  (d) => {
    $("skills-grid").innerHTML = Object.entries(d.skills)
      .map(([group, items]) => `<div><h3>${esc(group)}</h3><p class="tags">${items.map((i) => `<span>${esc(i)}</span>`).join("")}</p></div>`).join("");
  },
  (d) => {
    $("substack-text").textContent = d.substack.text;
    if (d.substack.url) $("substack-link").href = d.substack.url;
    else $("substack").hidden = true; // hidden until you add your Substack URL
  },
  (d) => { $("contact-links").innerHTML = linkList(d.links); },
];

fetch("content.json")
  .then((r) => r.json())
  .then((data) => {
    renderers.forEach((fn) => fn(data));
    $("year").textContent = new Date().getFullYear();
  })
  .catch((err) => {
    console.error(err);
    $("about-body").innerHTML = "<p>Could not load content.json. Check the file for a missing comma or quote.</p>";
  });

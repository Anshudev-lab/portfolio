(() => {
  "use strict";
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const grid = document.getElementById("project-grid");
  const dialog = document.getElementById("project-dialog");
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = String(value);
    return node;
  };
  function safeWebURL(value) {
    try { const url = new URL(value); return url.protocol === "https:" ? url.href : null; } catch (_) { return null; }
  }
  function showProject(project) {
    document.getElementById("dialog-category").textContent = project.category;
    document.getElementById("dialog-title").textContent = project.name;
    document.getElementById("dialog-description").textContent = project.description;
    const ul = document.getElementById("dialog-highlights");
    ul.replaceChildren();
    for (const item of project.highlights || []) ul.append(el("li", "", item));
    const website = document.getElementById("dialog-website");
    const url = safeWebURL(project.url);
    website.hidden = !url;
    if (url) website.href = url;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else { if (url) window.open(url, "_blank", "noopener,noreferrer"); }
  }
  for (const project of projects) {
    const article = el("article", "project-card");
    if (/^#[a-f0-9]{6}$/i.test(project.accent || "")) article.style.setProperty("--project-accent", project.accent);
    const art = el("div", "project-art");
    const panel = Number(project.imagePanel);
    if ([0, 1, 2].includes(panel)) art.classList.add("panel-" + panel);
    if (typeof project.image === "string" && /^assets\/[a-zA-Z0-9_./-]+\.(png|jpe?g|webp)$/i.test(project.image) && !project.image.includes("..")) {
      art.classList.add("custom-image");
      art.style.backgroundImage = 'url("' + ((window.PORTFOLIO_ASSETS || {})[project.image] || project.image) + '")';
    }
    art.setAttribute("role", "img"); art.setAttribute("aria-label", project.imageAlt || "Illustrative project visual");
    const body = el("div", "project-body");
    body.append(el("p", "project-category", project.category), el("h3", "", project.name), el("div", "project-domain", project.domain), el("p", "project-description", project.description));
    const tags = el("div", "tags");
    for (const tag of project.tags || []) tags.append(el("span", "tag", tag));
    const actions = el("div", "project-actions");
    const url = safeWebURL(project.url);
    if (url) {
      const link = el("a", "project-link", "Visit website ↗"); link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer"; actions.append(link);
    }
    const button = el("button", "detail-button", "Project details →");
    button.type = "button"; button.addEventListener("click", () => showProject(project));
    actions.append(button); body.append(tags, actions); article.append(art, body); grid.append(article);
  }
  // Concept links are regular local pages on hosting, with embedded offline
  // snapshots in the single-file preview.
  const concepts = Array.isArray(window.PORTFOLIO_CONCEPTS) ? window.PORTFOLIO_CONCEPTS : [];
  const conceptGrid = document.getElementById("concept-grid");
  for (const concept of concepts) {
    if (!/^[a-z0-9-]+$/.test(concept.slug)) continue;
    const card = el("article", "concept-card");
    const art = el("div", "concept-art concept-" + concept.visual);
    art.setAttribute("aria-hidden", "true");
    const wordmark = el("span", "concept-wordmark", concept.coverText);
    const screen = el("div", "concept-screen");
    for (let i = 0; i < 5; i++) screen.append(el("i"));
    art.append(wordmark, screen);
    const body = el("div", "project-body");
    body.append(el("p", "project-category", concept.category), el("h3", "", concept.name), el("p", "project-description", concept.description));
    const tags = el("div", "tags");
    for (const tag of concept.tags || []) tags.append(el("span", "tag", tag));
    const action = el("div", "project-actions");
    const demo = el("a", "project-link", "Open interactive demo ↗");
    let href = "demos/" + concept.slug + ".html";
    const embedded = (window.PORTFOLIO_DEMO_HTML || {})[concept.slug];
    if (typeof embedded === "string" && typeof URL.createObjectURL === "function") {
      href = URL.createObjectURL(new Blob([embedded], {type:"text/html;charset=utf-8"}));
    }
    demo.href = href; demo.target = "_blank"; demo.rel = "noopener noreferrer";
    action.append(demo);
    body.append(tags, action); card.append(art,body);
    conceptGrid.append(card);
  }
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  const toggle = document.getElementById("menu-toggle"), links = document.getElementById("nav-links");
  const closeMenu = () => { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open navigation"); };
  toggle.addEventListener("click", () => {
    const opened = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened)); toggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  document.getElementById("year").textContent = String(new Date().getFullYear());
  const email = "anant619051@gmail.com";
  document.getElementById("copy-email").addEventListener("click", async () => {
    const status = document.getElementById("copy-status");
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      status.textContent = "Email address copied.";
    } catch (_) {
      status.textContent = "Copy manually: " + email;
    }
  });
})();

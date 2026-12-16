/**
 * Renders PORTFOLIO data into index.html using safe DOM construction
 * and manages the Dark / Bright IBM VGA theme toggle.
 */
(function renderPortfolio() {
  if (typeof PORTFOLIO === "undefined") return;

  const THEME_KEY = "portfolio-vga-theme";
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    const normalized = theme === "bright" ? "bright" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    if (themeToggle) {
      themeToggle.textContent = normalized === "bright" ? "[THEME: BRIGHT]" : "[THEME: DARK]";
      themeToggle.setAttribute("aria-pressed", normalized === "bright" ? "true" : "false");
    }
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: normalized } }));
  }

  let initialTheme = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "bright" || saved === "dark") initialTheme = saved;
  } catch (_) {
    // Ignore storage errors
  }
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "bright" ? "dark" : "bright");
    });
  }

  function createExternalLink(href, text, className) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    if (className) link.className = className;
    if (!href.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  }

  // About
  const aboutBio = document.getElementById("about-bio");
  if (aboutBio) aboutBio.textContent = PORTFOLIO.about.bio;

  const conwayImg = document.getElementById("sidebar-conway");
  if (conwayImg) {
    conwayImg.src = PORTFOLIO.about.conwayGif;
    conwayImg.alt = PORTFOLIO.about.conwayAlt;
  }

  // Dossier quick channels
  const sidebarLinks = document.getElementById("sidebar-links");
  if (sidebarLinks) {
    const allChannels = PORTFOLIO.contact.professional.concat(PORTFOLIO.contact.personal);
    allChannels.forEach((channel) => {
      sidebarLinks.appendChild(createExternalLink(channel.href, channel.label));
    });
  }

  // Projects
  const projectsList = document.getElementById("projects-list");
  if (projectsList) {
    PORTFOLIO.projects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      if (project.badge) {
        const badge = document.createElement("div");
        badge.className = "badge";
        badge.textContent = `★ ${project.badge}`;
        card.appendChild(badge);
      }

      const title = document.createElement("h2");
      title.textContent = project.title;
      card.appendChild(title);

      const summary = document.createElement("p");
      summary.textContent = project.summary;
      card.appendChild(summary);

      const actions = document.createElement("div");
      actions.className = "project-actions";
      actions.appendChild(createExternalLink(project.url, "SITE ↗", "btn-retro"));
      if (project.repoUrl) {
        actions.appendChild(createExternalLink(project.repoUrl, "SOURCE REPO", "btn-retro"));
      }
      card.appendChild(actions);

      projectsList.appendChild(card);
    });
  }

  // Experience
  const experienceList = document.getElementById("experience-list");
  if (experienceList) {
    PORTFOLIO.experiences.forEach((exp) => {
      const item = document.createElement("article");
      item.className = "exp-item";

      const img = document.createElement("img");
      img.src = exp.image;
      img.alt = exp.imageAlt;
      item.appendChild(img);

      const body = document.createElement("div");
      body.className = "exp-body";

      const heading = document.createElement("h2");
      if (exp.url) {
        heading.appendChild(createExternalLink(exp.url, exp.title));
      } else {
        heading.textContent = exp.title;
      }
      body.appendChild(heading);

      const metaParts = [exp.role, exp.period].filter(Boolean);
      if (metaParts.length > 0) {
        const meta = document.createElement("div");
        meta.className = "exp-meta";
        meta.textContent = metaParts.join(" · ");
        body.appendChild(meta);
      }

      const desc = document.createElement("p");
      desc.textContent = exp.description;
      body.appendChild(desc);

      item.appendChild(body);
      experienceList.appendChild(item);
    });
  }
})();

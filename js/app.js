/**
 * Editorial Hardware Index — App Logic
 * Pure static JS: Grid/Index view toggle, category underline tabs, live search,
 * right slide-over project drawer, per-project YouTube links, and Project Manager.
 */
(function () {
  const STORAGE_KEY = "embedded_portfolio_projects_v2";
  const DEFAULT_DATA = window.PORTFOLIO_DATA || {
    profile: {},
    categories: ["Embedded Systems", "Display & UI", "Power & PCB", "Other Projects"],
    skills: [],
    projects: []
  };

  const YT_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14"><path fill="currentColor" d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z"/></svg>`;
  const LI_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14"><path fill="currentColor" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`;
  const GH_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>`;

  const state = {
    profile: { ...DEFAULT_DATA.profile },
    categories: [...(DEFAULT_DATA.categories || ["Embedded Systems", "Display & UI", "Power & PCB", "Other Projects"])],
    skills: [...(DEFAULT_DATA.skills || [])],
    projects: loadProjects(),
    activeCategory: "All",
    searchQuery: "",
    viewMode: "grid",
    detailProject: null,
    detailMediaIdx: 0,
    editingId: null,
    isAdminUnlocked: false,
    stagedDataMedia: []
  };

  const el = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url, fallback) {
    const raw = String(url || "").trim();
    if (!raw) return fallback || "";
    if (/^(https?:\/\/|mailto:|assets\/|\.\/|\.\.\/|data:image\/|data:video\/)/i.test(raw)) {
      return raw;
    }
    return fallback || "";
  }

  function isVideoSrc(src) {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(String(src || "")) || /^data:video\//i.test(String(src || ""));
  }

  function normalizeMediaItem(item) {
    if (typeof item === "string") {
      return { src: item, type: isVideoSrc(item) ? "video" : "image", caption: "", fit: "" };
    }
    if (item && typeof item === "object" && item.src) {
      return {
        src: item.src,
        type: item.type || (isVideoSrc(item.src) ? "video" : "image"),
        caption: item.caption || "",
        fit: item.fit || ""
      };
    }
    return null;
  }

  function padIndex(n) {
    return String(n).padStart(2, "0");
  }

  function loadProjects() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Fall back to data/projects.js
    }
    return JSON.parse(JSON.stringify(DEFAULT_DATA.projects || []));
  }

  function persistProjects() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.projects));
    } catch (_) {
      showToast("Browser storage full — click Export data/projects.js to save.");
    }
  }

  function showToast(msg) {
    const toast = el("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function hydrateProfile() {
    const p = state.profile;
    const name = p.name || "Giritharan R.";
    const ytUrl = safeUrl(p.youtube, "https://www.youtube.com/@jack_projects");
    const ghUrl = safeUrl(p.github, "https://github.com/gt-jack");
    const pcbUrl = safeUrl(p.pcbPortfolio, ghUrl);

    document.title = `${name} — Embedded Systems & Hardware Index`;
    el("nav-brand-name").textContent = name;
    el("hero-name").textContent = name;
    el("hero-role").textContent = p.role || "Embedded Systems & Hardware Engineer";
    el("hero-eyebrow").textContent = (p.eyebrow || "EMBEDDED SYSTEMS / FIRMWARE / HARDWARE").toUpperCase();
    el("hero-location").textContent = (p.location || "INDIA").toUpperCase();
    el("hero-intro").textContent = p.tagline || "";
    el("about-text").textContent = p.aboutText || p.tagline || "";
    el("footer-name").textContent = name;
    el("footer-year").textContent = String(new Date().getFullYear());

    if (p.avatar) {
      el("about-avatar").src = safeUrl(p.avatar, "assets/profile-giritharan.jpg");
      el("about-avatar").alt = name;
    }

    el("nav-youtube-link").href = ytUrl;
    el("hero-youtube-btn").href = ytUrl;
    el("profile-yt").href = ytUrl;
    el("contact-youtube").href = ytUrl;
    el("contact-youtube-text").textContent = ytUrl.replace(/^https?:\/\/(www\.)?youtube\.com\//i, "") || "YouTube Channel";

    el("profile-gh").href = ghUrl;
    el("contact-github").href = ghUrl;
    el("contact-github-text").textContent = ghUrl.replace(/^https?:\/\/(www\.)?/i, "");

    if (el("nav-pcb-link")) el("nav-pcb-link").href = pcbUrl;
    if (el("profile-pcb")) el("profile-pcb").href = pcbUrl;
    if (el("contact-pcb")) el("contact-pcb").href = pcbUrl;
    if (el("contact-pcb-text")) {
      el("contact-pcb-text").textContent = pcbUrl.replace(/^https?:\/\/(www\.)?/i, "") || "PCB Design Portfolio";
    }

    if (p.email) {
      el("profile-mail").href = `mailto:${p.email}`;
      el("contact-email").href = `mailto:${p.email}`;
      el("contact-email-text").textContent = p.email;
    }

    updateStats();
  }

  function updateStats() {
    el("stat-project-count").textContent = padIndex(state.projects.length);
    const cats = new Set(state.categories);
    state.projects.forEach((p) => p.category && cats.add(p.category));
    el("stat-category-count").textContent = padIndex(cats.size);
  }

  function renderSkills() {
    el("skills-grid").innerHTML = state.skills
      .map(
        (group) => `
        <div class="ledger-row">
          <h3>${escapeHtml(group.group)}</h3>
          <div class="ledger-items">
            ${(group.items || []).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function getAllCategories() {
    const set = new Set(["All", ...state.categories]);
    state.projects.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }

  function renderFilters() {
    const wrap = el("filter-pills");
    wrap.innerHTML = getAllCategories()
      .map(
        (cat) => `
        <button
          type="button"
          class="tab-btn ${state.activeCategory === cat ? "active" : ""}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${state.activeCategory === cat ? "true" : "false"}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    wrap.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });

    el("form-category").innerHTML = getAllCategories()
      .filter((c) => c !== "All")
      .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
      .join("");
  }

  function getFilteredProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.projects.filter((p) => {
      const catOk = state.activeCategory === "All" || p.category === state.activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return [p.title, p.description, p.category, p.platform, p.tools, ...(p.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }

  function buildMediaHtml(project, mediaList) {
    const first = mediaList[0];
    if (!first) {
      return `
        <div class="media-placeholder">
          <span class="ph-code">${escapeHtml(project.platform || "HARDWARE BUILD")}</span>
          <span class="ph-sub">${escapeHtml(project.tools || "Add photos or GIFs in Manage Projects")}</span>
        </div>`;
    }
    const cls = first.fit === "contain" ? ` class="media-contain"` : "";
    if (first.type === "video") {
      return `<video src="${escapeHtml(safeUrl(first.src))}"${cls} muted loop playsinline autoplay></video>`;
    }
    return `<img src="${escapeHtml(safeUrl(first.src))}" alt="${escapeHtml(project.title)}"${cls} loading="lazy" />`;
  }

  function renderProjects() {
    const grid = el("projects-grid");
    const listWrap = el("projects-list");
    const empty = el("projects-empty");
    const filtered = getFilteredProjects();
    updateStats();

    if (filtered.length === 0) {
      grid.innerHTML = "";
      listWrap.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    const defaultYt = safeUrl(state.profile.youtube, "https://www.youtube.com/@jack_projects");

    grid.hidden = state.viewMode !== "grid";
    listWrap.hidden = state.viewMode !== "list";

    grid.innerHTML = filtered
      .map((project, idx) => {
        const mediaList = (project.media || []).map(normalizeMediaItem).filter(Boolean);
        const liUrl = safeUrl(project.linkedinUrl, "");
        const ghUrl = safeUrl(project.githubUrl, "");
        const hasYtProp = Object.prototype.hasOwnProperty.call(project, "youtubeUrl");
        const ytUrl = hasYtProp ? safeUrl(project.youtubeUrl, "") : defaultYt;
        const ytLabel = project.youtubeLabel || "Watch on YouTube";
        const liLabel = project.linkedinLabel || "LinkedIn";
        const primaryActionHtml = liUrl
          ? `<a href="${escapeHtml(liUrl)}" target="_blank" rel="noopener noreferrer" class="li-btn">${LI_ICON}<span>${escapeHtml(liLabel)}</span></a>`
          : "";
        const ghActionHtml = ghUrl
          ? `<a href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener noreferrer" class="gh-btn">${GH_ICON}<span>Code on GitHub</span></a>`
          : "";
        const ytActionHtml = ytUrl
          ? `<a href="${escapeHtml(ytUrl)}" target="_blank" rel="noopener noreferrer" class="yt-btn">${YT_ICON}<span>${escapeHtml(ytLabel)}</span></a>`
          : "";

        return `
        <article class="project-card">
          <div class="card-media" data-open-id="${escapeHtml(project.id)}" role="button" tabindex="0">
            ${buildMediaHtml(project, mediaList)}
          </div>
          <div class="card-content">
            <div class="card-head-meta">
              <span class="mono">NO. ${padIndex(idx + 1)}</span>
              <div>
                <span class="tag-pill tag-accent">${escapeHtml(project.category || "Embedded")}</span>
              </div>
            </div>
            <h3 class="card-title" data-open-id="${escapeHtml(project.id)}">${escapeHtml(project.title)}</h3>
            <p class="card-desc">${escapeHtml(project.description || "")}</p>
            <div class="card-spec-line">
              <span>${escapeHtml(project.platform || "—")}</span>
              <span>${escapeHtml(project.tools || "—")}</span>
            </div>
            <div class="card-footer-actions">
              ${ghActionHtml}
              ${primaryActionHtml}
              ${ytActionHtml}
              <button type="button" class="mini-btn" data-open-id="${escapeHtml(project.id)}">Open Spec &rarr;</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    listWrap.innerHTML = filtered
      .map((project, idx) => {
        const liUrl = safeUrl(project.linkedinUrl, "");
        const ghUrl = safeUrl(project.githubUrl, "");
        const hasYtProp = Object.prototype.hasOwnProperty.call(project, "youtubeUrl");
        const ytUrl = hasYtProp ? safeUrl(project.youtubeUrl, "") : defaultYt;
        const ghBtn = ghUrl
          ? `<a href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener noreferrer" class="gh-btn">${GH_ICON}<span>Code on GitHub</span></a>`
          : "";
        const socialBtn = liUrl
          ? `<a href="${escapeHtml(liUrl)}" target="_blank" rel="noopener noreferrer" class="li-btn">${LI_ICON}<span>LinkedIn</span></a>`
          : "";
        const ytBtn = ytUrl
          ? `<a href="${escapeHtml(ytUrl)}" target="_blank" rel="noopener noreferrer" class="yt-btn">${YT_ICON}<span>YouTube</span></a>`
          : "";
        return `
        <div class="list-row">
          <span class="mono">${padIndex(idx + 1)}</span>
          <div>
            <div class="list-row-title" data-open-id="${escapeHtml(project.id)}">${escapeHtml(project.title)}</div>
            <span class="mono">${escapeHtml(project.category || "Embedded")}</span>
          </div>
          <div class="list-row-meta mono">${escapeHtml(project.platform || "—")}</div>
          <div class="list-row-actions">
            ${ghBtn}
            ${socialBtn}
            ${ytBtn}
            <button type="button" class="mini-btn" data-open-id="${escapeHtml(project.id)}">Spec &rarr;</button>
          </div>
        </div>`;
      })
      .join("");

    document.querySelectorAll("[data-open-id]").forEach((node) => {
      node.addEventListener("click", () => openDetailModal(node.dataset.openId));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDetailModal(node.dataset.openId);
        }
      });
    });
  }

  function openDetailModal(projectId) {
    const idx = state.projects.findIndex((p) => p.id === projectId);
    if (idx < 0) return;
    const project = state.projects[idx];
    state.detailProject = project;
    state.detailMediaIdx = 0;

    el("detail-index-label").textContent = `PROJECT ${padIndex(idx + 1)}`;
    el("detail-category").textContent = project.category || "Embedded";
    el("detail-title").textContent = project.title || "";
    el("detail-platform").textContent = project.platform || "—";
    el("detail-tools").textContent = project.tools || "—";
    el("detail-description").textContent = project.description || "";

    const highlights = Array.isArray(project.highlights) ? project.highlights.filter(Boolean) : [];
    const wrap = el("detail-highlights-wrap");
    if (highlights.length) {
      wrap.hidden = false;
      el("detail-highlights").innerHTML = highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    } else {
      wrap.hidden = true;
      el("detail-highlights").innerHTML = "";
    }

    el("detail-tags").innerHTML = (project.tags || []).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("");

    const liBtn = el("detail-linkedin-link");
    const liUrl = safeUrl(project.linkedinUrl, "");
    if (liBtn) {
      if (liUrl) {
        liBtn.href = liUrl;
        el("detail-linkedin-label").textContent = project.linkedinLabel || "View on LinkedIn";
        liBtn.hidden = false;
      } else {
        liBtn.hidden = true;
      }
    }

    const ghBtn = el("detail-github-link");
    const ghUrl = safeUrl(project.githubUrl, "");
    if (ghUrl) {
      ghBtn.href = ghUrl;
      ghBtn.hidden = false;
    } else {
      ghBtn.hidden = true;
    }

    renderDetailMedia();
    el("detail-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderDetailMedia() {
    const project = state.detailProject;
    if (!project) return;
    const mediaList = (project.media || []).map(normalizeMediaItem).filter(Boolean);
    const stage = el("detail-stage");
    const thumbs = el("detail-thumbs");
    const counter = el("media-counter");
    const caption = el("media-caption");
    const prevBtn = el("media-prev-btn");
    const nextBtn = el("media-next-btn");

    if (mediaList.length === 0) {
      stage.innerHTML = buildMediaHtml(project, []);
      thumbs.innerHTML = "";
      counter.textContent = "0 / 0";
      caption.textContent = "No preview media uploaded yet.";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }

    const idx = ((state.detailMediaIdx % mediaList.length) + mediaList.length) % mediaList.length;
    state.detailMediaIdx = idx;
    const item = mediaList[idx];

    stage.innerHTML =
      item.type === "video"
        ? `<video src="${escapeHtml(safeUrl(item.src))}" controls autoplay loop playsinline></video>`
        : `<img src="${escapeHtml(safeUrl(item.src))}" alt="${escapeHtml(item.caption || project.title)}" />`;

    counter.textContent = `${idx + 1} / ${mediaList.length}`;
    caption.textContent = item.caption || "";
    prevBtn.disabled = mediaList.length <= 1;
    nextBtn.disabled = mediaList.length <= 1;

    thumbs.innerHTML = mediaList
      .map((m, i) =>
        m.type === "video"
          ? `<button type="button" class="detail-thumb ${i === idx ? "active" : ""}" data-idx="${i}"><span class="mono">MP4</span></button>`
          : `<button type="button" class="detail-thumb ${i === idx ? "active" : ""}" data-idx="${i}"><img src="${escapeHtml(safeUrl(m.src))}" alt="" /></button>`
      )
      .join("");

    thumbs.querySelectorAll(".detail-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.detailMediaIdx = Number(btn.dataset.idx);
        renderDetailMedia();
      });
    });
  }

  function closeModal(id) {
    el(id).hidden = true;
    const anyOpen = ["detail-modal", "auth-modal", "manager-modal"].some((m) => !el(m).hidden);
    if (!anyOpen) document.body.style.overflow = "";
  }

  /* Project Manager */
  function openAuthOrManager() {
    if (state.isAdminUnlocked) {
      openManager();
      return;
    }
    el("auth-error").hidden = true;
    el("auth-password-input").value = "";
    el("auth-modal").hidden = false;
    document.body.style.overflow = "hidden";
    el("auth-password-input").focus();
  }

  function openManager() {
    el("nav-manager-item").hidden = false;
    renderManagerList();
    if (state.projects.length > 0 && !state.editingId) loadProjectIntoForm(state.projects[0]);
    else if (state.projects.length === 0) resetFormForNew();
    el("manager-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderManagerList() {
    const list = el("manager-list");
    list.innerHTML = state.projects
      .map(
        (p, idx) => `
        <div class="manager-item ${state.editingId === p.id ? "active" : ""}" data-id="${escapeHtml(p.id)}">
          <div>
            <span class="manager-item-title">${escapeHtml(p.title)}</span>
            <span class="manager-item-cat">${escapeHtml(p.category || "")}</span>
          </div>
          <div class="manager-item-order">
            <button type="button" data-move="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>▲</button>
            <button type="button" data-move="down" data-idx="${idx}" ${idx === state.projects.length - 1 ? "disabled" : ""}>▼</button>
          </div>
        </div>`
      )
      .join("");

    list.querySelectorAll(".manager-item").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.dataset.move) return;
        const proj = state.projects.find((p) => p.id === row.dataset.id);
        if (proj) loadProjectIntoForm(proj);
      });
    });

    list.querySelectorAll("[data-move]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.idx);
        const target = idx + (btn.dataset.move === "up" ? -1 : 1);
        if (target < 0 || target >= state.projects.length) return;
        const tmp = state.projects[idx];
        state.projects[idx] = state.projects[target];
        state.projects[target] = tmp;
        persistProjects();
        renderManagerList();
        renderProjects();
      });
    });
  }

  function loadProjectIntoForm(p) {
    state.editingId = p.id;
    state.stagedDataMedia = [];
    el("form-id").value = p.id;
    el("form-title").value = p.title || "";
    el("form-category").value = p.category || state.categories[0] || "Embedded Systems";
    el("form-platform").value = p.platform || "";
    el("form-tools").value = p.tools || "";
    el("form-tags").value = (p.tags || []).join(", ");
    el("form-youtube-url").value = p.youtubeUrl || "";
    el("form-youtube-label").value = p.youtubeLabel || "Watch on YouTube";
    el("form-linkedin-url").value = p.linkedinUrl || "";
    el("form-github-url").value = p.githubUrl || "";
    el("form-description").value = p.description || "";
    el("form-highlights").value = (p.highlights || []).join("\n");
    el("form-media-paths").value = (p.media || [])
      .map(normalizeMediaItem)
      .filter(Boolean)
      .map((m) => m.src)
      .join("\n");
    el("form-media-files").value = "";
    el("delete-project-btn").hidden = false;
    renderManagerList();
  }

  function resetFormForNew() {
    state.editingId = null;
    state.stagedDataMedia = [];
    el("project-form").reset();
    el("form-id").value = "";
    el("form-youtube-url").value = state.profile.youtube || "https://www.youtube.com/@jack_projects";
    el("form-youtube-label").value = "Watch on YouTube";
    el("form-github-url").value = state.profile.github || "";
    el("delete-project-btn").hidden = true;
    renderManagerList();
  }

  function slugify(str) {
    return String(str || "project").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
  }

  function exportDataFile() {
    const payload = {
      profile: state.profile,
      categories: state.categories,
      skills: state.skills,
      projects: state.projects
    };
    const content = `/**\n * Embedded & Hardware Projects Portfolio Data\n */\n\nwindow.PORTFOLIO_DATA = ${JSON.stringify(payload, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported projects.js — replace data/projects.js and push to GitHub.");
  }

  function bindEvents() {
    const menuBtn = el("mobile-menu-btn");
    const nav = el("nav-links");
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    el("project-search").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProjects();
    });

    [el("view-grid-btn"), el("view-list-btn")].forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        el("view-grid-btn").classList.toggle("active", state.viewMode === "grid");
        el("view-list-btn").classList.toggle("active", state.viewMode === "list");
        renderProjects();
      });
    });

    el("detail-close-btn").addEventListener("click", () => closeModal("detail-modal"));
    el("media-prev-btn").addEventListener("click", () => {
      state.detailMediaIdx -= 1;
      renderDetailMedia();
    });
    el("media-next-btn").addEventListener("click", () => {
      state.detailMediaIdx += 1;
      renderDetailMedia();
    });

    el("unlock-manager-btn").addEventListener("click", openAuthOrManager);
    el("nav-manager-item").addEventListener("click", openAuthOrManager);
    el("auth-close-btn").addEventListener("click", () => closeModal("auth-modal"));
    el("manager-close-btn").addEventListener("click", () => closeModal("manager-modal"));

    ["detail-modal", "auth-modal", "manager-modal"].forEach((id) => {
      el(id).addEventListener("click", (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["detail-modal", "auth-modal", "manager-modal"].forEach((id) => {
          if (!el(id).hidden) closeModal(id);
        });
      }
      if (!el("detail-modal").hidden) {
        if (e.key === "ArrowLeft") {
          state.detailMediaIdx -= 1;
          renderDetailMedia();
        } else if (e.key === "ArrowRight") {
          state.detailMediaIdx += 1;
          renderDetailMedia();
        }
      }
    });

    el("auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const expected = state.profile.adminPassword || "embedded-admin-2026";
      if (el("auth-password-input").value === expected) {
        state.isAdminUnlocked = true;
        closeModal("auth-modal");
        openManager();
      } else {
        el("auth-error").hidden = false;
      }
    });

    el("new-project-btn").addEventListener("click", resetFormForNew);
    el("export-data-btn").addEventListener("click", exportDataFile);
    el("reset-data-btn").addEventListener("click", () => {
      if (!confirm("Reset local preview changes back to data/projects.js defaults?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state.projects = JSON.parse(JSON.stringify(DEFAULT_DATA.projects || []));
      renderFilters();
      renderProjects();
      renderManagerList();
      if (state.projects[0]) loadProjectIntoForm(state.projects[0]);
      else resetFormForNew();
      showToast("Reset to defaults.");
    });

    el("form-media-files").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      state.stagedDataMedia = [];
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          state.stagedDataMedia.push({
            src: reader.result,
            type: file.type.startsWith("video/") ? "video" : "image",
            caption: file.name
          });
        };
        reader.readAsDataURL(file);
      });
    });

    el("project-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = el("form-title").value.trim();
      if (!title) return;
      const existingId = el("form-id").value.trim();
      const id = existingId || `${slugify(title)}-${Date.now().toString(36).slice(-4)}`;
      const mediaPaths = el("form-media-paths")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((src) => ({ src, type: isVideoSrc(src) ? "video" : "image", caption: "" }));

      const projectObj = {
        id,
        title,
        category: el("form-category").value || "Embedded Systems",
        platform: el("form-platform").value.trim(),
        tools: el("form-tools").value.trim(),
        tags: el("form-tags").value.split(",").map((s) => s.trim()).filter(Boolean),
        youtubeUrl: el("form-youtube-url").value.trim(),
        youtubeLabel: el("form-youtube-label").value.trim() || "Watch on YouTube",
        linkedinUrl: el("form-linkedin-url").value.trim(),
        linkedinLabel: "View on LinkedIn",
        githubUrl: el("form-github-url").value.trim(),
        description: el("form-description").value.trim(),
        highlights: el("form-highlights").value.split("\n").map((s) => s.trim()).filter(Boolean),
        media: [...mediaPaths, ...state.stagedDataMedia]
      };

      const idx = state.projects.findIndex((p) => p.id === existingId);
      if (idx >= 0) state.projects[idx] = projectObj;
      else state.projects.unshift(projectObj);

      state.editingId = id;
      state.stagedDataMedia = [];
      persistProjects();
      renderFilters();
      renderProjects();
      renderManagerList();
      el("delete-project-btn").hidden = false;
      showToast("Saved locally! Export data/projects.js for GitHub Pages.");
    });

    el("delete-project-btn").addEventListener("click", () => {
      if (!state.editingId || !confirm("Delete this project?")) return;
      state.projects = state.projects.filter((p) => p.id !== state.editingId);
      persistProjects();
      renderFilters();
      renderProjects();
      if (state.projects[0]) loadProjectIntoForm(state.projects[0]);
      else resetFormForNew();
      showToast("Project deleted.");
    });
  }

  function init() {
    hydrateProfile();
    renderSkills();
    renderFilters();
    renderProjects();
    bindEvents();

    if (new URLSearchParams(window.location.search).get("admin") === "1") {
      el("nav-manager-item").hidden = false;
    }
  }

  init();
})();

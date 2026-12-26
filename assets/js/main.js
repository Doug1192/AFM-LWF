/* =====================================================================
   AFM-LWF — site behaviour (no libraries, no build step)
   You should not need to edit this file. Church details live in
   site-config.js; gallery entries live in gallery-data.js.
   ===================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const SITE = window.SITE || {};
  const GALLERY = (window.GALLERY || []).slice();
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const TBC = '<span class="tbc">To be confirmed</span>';
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const val = (s) => (s && String(s).trim() ? esc(s) : TBC);

  /* ---------- Icons ---------- */
  const ICON = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.1 1.8 3.6 4 3.8v3.1a7.2 7.2 0 0 1-4-1.3v6.2a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.2a2.7 2.7 0 1 0 1.8 2.5V3h3.1z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11.5 11.5 0 0 1-4.5-4c-.3-.5-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"/><circle cx="12" cy="13" r="4"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-3v10l-6-3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
  };
  const SOCIAL_LABEL = { facebook: "Facebook", youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok", whatsapp: "WhatsApp" };

  /* ---------- Mobile navigation ---------- */
  const toggle = $(".nav-toggle");
  const nav = $(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); } });
  }

  /* ---------- Logo fallback ---------- */
  $$(".brand-mark img").forEach((img) => {
    const fail = () => { img.parentNode.classList.add("no-logo"); img.remove(); };
    if (img.complete && img.naturalWidth === 0) fail(); else img.addEventListener("error", fail);
  });

  /* ---------- Church details from site-config.js ---------- */
  const addr = SITE.address || {};
  const hasAddress = !!(addr.street && addr.street.trim());
  const addressText = [[addr.street, addr.city, addr.state].filter((x) => x && String(x).trim()).join(", "), addr.zip].filter((x) => x && String(x).trim()).join(" ");
  const fill = (key, html) => $$(`[data-site="${key}"]`).forEach((el) => (el.innerHTML = html));

  fill("name", esc(SITE.name));
  fill("pastor", esc(SITE.leaders?.pastor));
  fill("firstLady", esc(SITE.leaders?.firstLady));
  fill("address", hasAddress ? esc(addressText) : `${TBC}${addr.state ? ` <span class="tbc">— ${esc(addr.city || "")}${addr.city ? ", " : ""}${esc(addr.state)}</span>` : ""}`);
  fill("phone", SITE.contact?.phone ? `<a href="tel:${esc(SITE.contact.phone.replace(/[^+\d]/g, ""))}">${esc(SITE.contact.phone)}</a>` : TBC);
  fill("phoneLabel", esc(SITE.contact?.phoneLabel || "Phone"));
  fill("email", SITE.contact?.email ? `<a href="mailto:${esc(SITE.contact.email)}">${esc(SITE.contact.email)}</a>` : TBC);
  fill("year", String(new Date().getFullYear()));

  const services = SITE.services || [];
  const sunday = services[0] || {};
  fill("mainService", `${esc(sunday.day || "Sunday")}s · ${val(sunday.time)}`);
  const kids = services.find((s) => /school|kids|children/i.test(s.name)) || {};
  fill("sundaySchoolTime", `${esc(kids.day || "Sunday")}s · ${val(kids.time)}`);

  $$("[data-site-services]").forEach((ul) => {
    ul.innerHTML = services.map((s) => `<li><span class="what">${esc(s.name)}<small>${esc(s.day)}</small></span><span class="when">${val(s.time)}</span></li>`).join("");
  });

  const zooms = SITE.zoom || [];
  const z0 = zooms[0] || {};
  fill("zoomSummary", `${z0.day ? esc(z0.day) + "s" : TBC}${z0.time ? " · " + esc(z0.time) : ""}`);
  $$("[data-site-zoom]").forEach((box) => {
    box.innerHTML = zooms.map((z) => `
      <ul class="schedule"><li><span class="what">${esc(z.name)}<small>Online via Zoom</small></span><span class="when">${z.day ? esc(z.day) : TBC}${z.time ? "<br>" + esc(z.time) : ""}</span></li></ul>
      ${z.meetingId || z.passcode ? `<p class="zoom-meta">${z.meetingId ? `Meeting ID: <code>${esc(z.meetingId)}</code>` : ""}${z.meetingId && z.passcode ? " &nbsp;·&nbsp; " : ""}${z.passcode ? `Passcode: <code>${esc(z.passcode)}</code>` : ""}</p>` : ""}
      ${z.link ? `<a class="btn btn--navy" href="${esc(z.link)}" target="_blank" rel="noopener">${ICON.video} Join on Zoom</a>` : `<span class="btn btn--navy" aria-disabled="true">${ICON.video} Zoom link coming soon</span>`}
    `).join('<hr style="border:0;border-top:1px solid var(--line);margin:24px 0">');
  });
  $$("[data-zoom-link]").forEach((a) => {
    if (z0.link) { a.href = z0.link; a.target = "_blank"; a.rel = "noopener"; }
  });

  // Social links (only those with a URL)
  const socials = Object.entries(SITE.social || {}).filter(([, url]) => url && url.trim());
  $$("[data-site-social]").forEach((ul) => {
    ul.innerHTML = socials.length
      ? socials.map(([k, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${ICON[k] || ""}<span>${SOCIAL_LABEL[k] || esc(k)}</span></a></li>`).join("")
      : '<li><span class="tbc">Social media links coming soon</span></li>';
  });
  $$("[data-site-social-icons]").forEach((div) => {
    div.innerHTML = socials.map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${SOCIAL_LABEL[k] || esc(k)}">${ICON[k] || ""}</a>`).join("");
  });

  // Map
  $$("[data-site-map]").forEach((wrap) => {
    if (hasAddress) {
      const q = encodeURIComponent(addressText);
      wrap.innerHTML = `<iframe title="Map to ${esc(SITE.shortName || "church")}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(addressText)}&output=embed"></iframe>`;
      $$("[data-directions]").forEach((a) => { a.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`; a.removeAttribute("aria-disabled"); });
    } else {
      wrap.innerHTML = '<div class="ph"><div><strong>Map coming soon</strong><br>Our address will appear here.</div></div>';
    }
  });

  /* ---------- Home banner slideshow ---------- */
  $$("[data-slideshow]").forEach((wrap) => {
    const slides = $$("img", wrap);
    const dotsBox = $("[data-slideshow-dots]");
    if (slides.length < 2) return;
    let i = 0, timer = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = slides.map((_, n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Show photo " + (n + 1) + " of " + slides.length);
      b.addEventListener("click", () => { go(n); restart(); });
      if (dotsBox) dotsBox.appendChild(b);
      return b;
    });
    function go(n) {
      slides[i].classList.remove("active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("active");
      dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
    }
    function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 6000); }
    document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : restart()));
    go(0); restart();
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("in"));

  /* =====================================================================
     GALLERY
     ===================================================================== */
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const parseDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const longDate = (dt) => dt ? dt.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "Date to be added";
  const ytId = (url) => {
    if (!url) return "";
    const m = /(?:youtu\.be\/|v=|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})/.exec(url);
    return m ? m[1] : "";
  };
  const slug = (a, i) => (a.date || "undated") + "-" + String(a.title || i).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const albums = GALLERY.map((a, i) => ({ ...a, _dt: parseDate(a.date), _id: slug(a, i), photos: a.photos || [], videos: (a.videos || []) }))
    .sort((a, b) => (b._dt?.getTime() ?? -Infinity) - (a._dt?.getTime() ?? -Infinity));

  const coverOf = (a) => {
    const p = a.photos.find((p) => p && p.src);
    if (p) return `<img src="${esc(p.src)}" alt="" loading="lazy" decoding="async">`;
    const v = a.videos.map((v) => ytId(v.url)).find(Boolean);
    if (v) return `<img src="https://i.ytimg.com/vi/${v}/hqdefault.jpg" alt="" loading="lazy">`;
    return `<div class="ph">${ICON.camera}</div>`;
  };
  const stamp = (dt) => dt
    ? `<span class="date-stamp" aria-hidden="true"><span class="m">${MONTHS[dt.getMonth()].slice(0, 3)}</span><span class="d">${dt.getDate()}</span><span class="y">${dt.getFullYear()}</span></span>`
    : "";
  const albumCard = (a, tag = "button") => {
    const nP = a.photos.length, nV = a.videos.length;
    const attrs = tag === "a" ? `href="gallery.html#${a._id}"` : `type="button" data-album="${a._id}"`;
    return `<${tag} class="album-card reveal" ${attrs} aria-label="${esc(a.title)}, ${esc(longDate(a._dt))}">
      <div class="album-cover">${coverOf(a)}${stamp(a._dt)}
        ${a.sample ? '<span class="badge badge--sample">Sample</span>' : ""}
        <span class="album-badges">${nP ? `<span class="badge">${ICON.camera}${nP}</span>` : ""}${nV ? `<span class="badge">${ICON.video}${nV}</span>` : ""}</span>
      </div>
      <div class="album-body"><span class="cat">${esc(a.category || "")}</span><h3>${esc(a.title)}</h3><time ${a.date ? `datetime="${esc(a.date)}"` : ""}>${esc(longDate(a._dt))}</time></div>
    </${tag}>`;
  };

  // Home page: latest 3
  $$("[data-gallery-latest]").forEach((el) => {
    const n = +el.dataset.galleryLatest || 3;
    const list = albums.slice(0, n);
    el.innerHTML = list.length ? list.map((a) => albumCard(a, "a")).join("") : '<p class="empty-state">Photos and videos coming soon.</p>';
    observeNew(el);
  });

  // Photo strip filtered by category (Sunday School page)
  $$("[data-gallery-photos]").forEach((el) => {
    const cat = el.dataset.galleryPhotos;
    const photos = albums.filter((a) => a.category === cat).flatMap((a) => a.photos.filter((p) => p && p.src));
    el.innerHTML = photos.slice(0, +el.dataset.limit || 12).map((p, i) => `<button type="button" data-lb="${i}" aria-label="View photo: ${esc(p.alt || "")}"><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy" decoding="async"></button>`).join("");
    el.addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (b) Lightbox.open(photos, +b.dataset.lb); });
  });

  function observeNew(root) {
    if (!("IntersectionObserver" in window)) { $$(".reveal", root).forEach((x) => x.classList.add("in")); return; }
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.08 });
    $$(".reveal", root).forEach((x) => io.observe(x));
  }

  // Full gallery page
  const galleryRoot = $("#gallery-root");
  if (galleryRoot) {
    const state = { cat: "All", type: "all", year: "all", q: "" };
    const cats = ["All", ...Array.from(new Set(albums.map((a) => a.category).filter(Boolean)))];
    const years = Array.from(new Set(albums.map((a) => a._dt?.getFullYear()).filter(Boolean))).sort((a, b) => b - a);

    $("#chip-row").innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${c === "All"}">${esc(c)}</button>`).join("");
    $("#year-select").innerHTML = '<option value="all">All years</option>' + years.map((y) => `<option value="${y}">${y}</option>`).join("");

    const render = () => {
      const q = state.q.trim().toLowerCase();
      const list = albums.filter((a) =>
        (state.cat === "All" || a.category === state.cat) &&
        (state.year === "all" || String(a._dt?.getFullYear()) === state.year) &&
        (state.type === "all" || (state.type === "photos" ? a.photos.length : a.videos.length)) &&
        (!q || `${a.title} ${a.description || ""} ${a.category || ""} ${longDate(a._dt)}`.toLowerCase().includes(q)));
      $("#result-count").textContent = `${list.length} ${list.length === 1 ? "album" : "albums"}`;
      if (!list.length) { galleryRoot.innerHTML = '<div class="empty-state"><h3>Nothing here yet</h3><p>Try a different filter, or check back after Sunday.</p></div>'; return; }
      const groups = new Map();
      list.forEach((a) => {
        const key = a._dt ? `${MONTHS[a._dt.getMonth()]} ${a._dt.getFullYear()}` : "Date to be added";
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(a);
      });
      galleryRoot.innerHTML = Array.from(groups).map(([k, arr]) => `<section class="month-group" aria-label="${esc(k)}"><h2>${esc(k)}</h2><div class="album-grid">${arr.map((a) => albumCard(a)).join("")}</div></section>`).join("");
      observeNew(galleryRoot);
    };

    $("#chip-row").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      state.cat = b.dataset.cat;
      $$(".chip", $("#chip-row")).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      render();
    });
    $("#type-select").addEventListener("change", (e) => { state.type = e.target.value; render(); });
    $("#year-select").addEventListener("change", (e) => { state.year = e.target.value; render(); });
    $("#search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
    galleryRoot.addEventListener("click", (e) => { const b = e.target.closest("[data-album]"); if (b) openAlbum(b.dataset.album, true); });

    render();

    /* Album dialog (deep-linkable: gallery.html#<album-id>) */
    const dlg = $("#album-dialog");
    let current = null;
    function openAlbum(id, push) {
      const a = albums.find((x) => x._id === id); if (!a || !dlg) return;
      current = a;
      $("#album-title").textContent = a.title;
      $("#album-date").textContent = longDate(a._dt);
      $("#album-cat").textContent = a.category || "";
      const vids = a.videos.map((v) => {
        const id = ytId(v.url);
        if (id) return `<div class="video-tile"><button type="button" data-yt="${id}" aria-label="Play video: ${esc(v.title || a.title)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span class="play">${ICON.play}</span><span class="vt-title">${esc(v.title || "")}</span></button></div>`;
        if (v.url) return `<div class="video-tile ph-video"><a class="btn btn--gold" style="position:absolute;inset:auto 0 0 0;margin:auto;top:0;width:max-content;height:max-content" href="${esc(v.url)}" target="_blank" rel="noopener">${ICON.play} Watch ${esc(v.title || "video")}</a></div>`;
        return `<div class="video-tile ph-video"><span class="vt-title">${esc(v.title || "Video")} — link coming soon</span></div>`;
      }).join("");
      const photos = a.photos;
      const pics = photos.map((p, i) => p && p.src
        ? `<button type="button" data-lb="${i}" aria-label="View photo ${i + 1}${p.alt ? ": " + esc(p.alt) : ""}"><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy" decoding="async"></button>`
        : `<button type="button" disabled aria-label="Photo placeholder"><span class="ph">${ICON.camera}</span></button>`).join("");
      $("#album-body").innerHTML = `
        ${a.description ? `<p class="lead" style="margin-top:0">${esc(a.description)}</p>` : ""}
        ${vids ? `<h3 class="sub-head">${ICON.video} Videos</h3><div class="video-list">${vids}</div>` : ""}
        ${pics ? `<h3 class="sub-head">${ICON.camera} Photos <span style="font-weight:400;color:var(--muted)">(${photos.length})</span></h3><div class="photo-grid">${pics}</div>` : ""}`;
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      if (push) history.replaceState(null, "", "#" + a._id);
    }
    if (dlg) {
      $("#album-body").addEventListener("click", (e) => {
        const yt = e.target.closest("[data-yt]");
        if (yt) { yt.parentNode.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt.dataset.yt}?autoplay=1&rel=0" title="Service video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`; return; }
        const b = e.target.closest("[data-lb]");
        if (b && current) Lightbox.open(current.photos.filter((p) => p && p.src), current.photos.filter((p, i) => p && p.src && i < +b.dataset.lb).length);
      });
      $("#album-close").addEventListener("click", () => dlg.close());
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", () => { $("#album-body").innerHTML = ""; history.replaceState(null, "", location.pathname + location.search); });
      const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id) openAlbum(id, false); };
      window.addEventListener("hashchange", fromHash);
      fromHash();
    }
  }

  /* ---------- Lightbox ---------- */
  const Lightbox = (() => {
    let el, img, cap, list = [], idx = 0, lastFocus;
    function build() {
      el = document.createElement("div");
      el.className = "lightbox"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Photo viewer");
      el.innerHTML = `<img alt=""><p class="lb-caption"></p>
        <button class="lb-btn lb-close" type="button" aria-label="Close">${ICON.close}</button>
        <button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${ICON.prev}</button>
        <button class="lb-btn lb-next" type="button" aria-label="Next photo">${ICON.next}</button>`;
      document.body.appendChild(el);
      img = $("img", el); cap = $(".lb-caption", el);
      $(".lb-close", el).onclick = close;
      $(".lb-prev", el).onclick = () => show(idx - 1);
      $(".lb-next", el).onclick = () => show(idx + 1);
      el.addEventListener("click", (e) => { if (e.target === el) close(); });
      let x0 = null;
      el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
      el.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });
      document.addEventListener("keydown", (e) => {
        if (!el.classList.contains("open")) return;
        if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
        if (e.key === "ArrowLeft") show(idx - 1);
        if (e.key === "ArrowRight") show(idx + 1);
      }, true);
    }
    function show(i) {
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      img.src = list[idx].src; img.alt = list[idx].alt || "";
      cap.textContent = `${list[idx].alt ? list[idx].alt + " · " : ""}${idx + 1} of ${list.length}`;
      [ $(".lb-prev", el), $(".lb-next", el) ].forEach((b) => (b.hidden = list.length < 2));
    }
    function open(photos, i) { if (!el) build(); (document.querySelector("dialog[open]") || document.body).appendChild(el); list = photos; lastFocus = document.activeElement; el.classList.add("open"); show(i || 0); $(".lb-close", el).focus(); }
    function close() { el.classList.remove("open"); lastFocus && lastFocus.focus(); }
    return { open };
  })();
})();

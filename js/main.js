/* =========================================================
   喵域傳說 官方網站：互動與動畫
   ========================================================= */
(() => {
  "use strict";
  const C = window.SITE_CONFIG || {};
  const D = window.GAME_DATA || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  // 系統設定「減少動態效果」時關閉動畫；網址加上 ?motion=1 可以強制開啟（預覽用）
  const forceMotion = new URLSearchParams(location.search).has("motion");
  const reduced = !forceMotion && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (forceMotion) document.documentElement.classList.add("force-motion");
  const isUrl = (u) => typeof u === "string" && /^https?:\/\//.test(u.trim());
  const regionById = (id) => D.regions.find((r) => r.id === id);
  const bossById = (id) => D.bosses.find((b) => b.id === id);

  /* ---------- HERO ---------- */
  $("#heroMeta").innerHTML = [
    ["最新版本", "v" + C.version],
    ["Minecraft", C.minecraft],
    ["載入器", C.loader],
    ["主線", "7 章"],
    ["Boss", D.bosses.length + " 隻"]
  ].map(([k, v]) => `<li>${esc(k)} <b>${esc(v)}</b></li>`).join("");

  const tag = $("#heroTagline");
  if (!reduced) {
    const text = tag.textContent;
    tag.innerHTML = [...text].map((ch, i) => `<span class="ch" style="animation-delay:${0.5 + i * 0.06}s">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
    tag.setAttribute("aria-label", text);
  }

  // 視差：滑鼠與捲動
  const layers = $$(".hero .layer");
  let mx = 0, my = 0, tx = 0, ty = 0, sy = 0;
  addEventListener("pointermove", (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  function parallax() {
    tx += (mx - tx) * 0.06; ty += (my - ty) * 0.06;
    sy = scrollY;
    if (sy < innerHeight * 1.2) {
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth);
        l.style.transform = `translate3d(${-tx * d * 300}px, ${-ty * d * 160 + sy * d * 2.2}px, 0)`;
      });
    }
    requestAnimationFrame(parallax);
  }
  if (!reduced) requestAnimationFrame(parallax);

  /* ---------- 星空與流星（HERO） ---------- */
  function starfield(canvas) {
    const ctx = canvas.getContext("2d");
    let w, h, stars = [], meteors = [], visible = true, dpr = Math.min(devicePixelRatio || 1, 2);
    function size() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 9000);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h * 0.75, r: Math.random() * 1.3 + 0.2,
        p: Math.random() * Math.PI * 2, s: 0.6 + Math.random() * 1.8,
        c: Math.random() < 0.15 ? "255,220,150" : Math.random() < 0.3 ? "150,230,255" : "255,255,255"
      }));
    }
    size(); addEventListener("resize", size);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    function frame(t) {
      requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      const tt = t / 1000;
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(s.p + tt * s.s));
        ctx.fillStyle = `rgba(${s.c},${a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.25) { ctx.fillRect(s.x - s.r * 3 * a, s.y - 0.3, s.r * 6 * a, 0.6); ctx.fillRect(s.x - 0.3, s.y - s.r * 3 * a, 0.6, s.r * 6 * a); }
      }
      if (Math.random() < 0.004 && meteors.length < 2) meteors.push({ x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.3, v: 9 + Math.random() * 6, l: 0 });
      meteors = meteors.filter((m) => {
        m.x -= m.v; m.y += m.v * 0.45; m.l++;
        const g = ctx.createLinearGradient(m.x, m.y, m.x + 120, m.y - 54);
        g.addColorStop(0, "rgba(255,240,210,.9)"); g.addColorStop(1, "rgba(255,240,210,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x + 120, m.y - 54); ctx.stroke();
        return m.l < 70;
      });
    }
    if (!reduced) requestAnimationFrame(frame); else frame(0);
  }
  starfield($("#heroStars"));

  /* ---------- 全頁漂浮星塵 ---------- */
  (function dust() {
    if (reduced) return;
    const cv = $("#dust"), ctx = cv.getContext("2d");
    let w, h, ps = [];
    const dpr = Math.min(devicePixelRatio || 1, 2);
    function size() {
      w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 760 ? 22 : 46;
      ps = Array.from({ length: n }, () => spawn(true));
    }
    function spawn(any) {
      return { x: Math.random() * w, y: any ? Math.random() * h : h + 10, r: Math.random() * 1.8 + 0.4,
        vy: 0.15 + Math.random() * 0.45, vx: (Math.random() - 0.5) * 0.2, p: Math.random() * 6.28,
        c: Math.random() < 0.6 ? "246,220,156" : "130,225,245" };
    }
    size(); addEventListener("resize", size);
    let last = 0;
    (function frame(t) {
      requestAnimationFrame(frame);
      if (t - last < 30) return; last = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.y -= p.vy; p.x += p.vx + Math.sin(t / 1600 + p.p) * 0.15;
        if (p.y < -10) ps[i] = spawn(false);
        const a = 0.25 + 0.5 * Math.abs(Math.sin(t / 900 + p.p));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(${p.c},${a})`); g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill();
      }
    })(0);
  })();

  /* ---------- 導覽列 ---------- */
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  function closeMenu() { links.classList.remove("open"); nav.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", () => {
    const open = !links.classList.contains("open");
    links.classList.toggle("open", open); nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("a", links).forEach((a) => a.addEventListener("click", closeMenu));
  const sectionIds = ["home", "lore", "features", "world", "bestiary", "download", "updates", "support", "community"];
  const spy = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (e.isIntersecting) $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sectionIds.forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- LORE ---------- */
  const loreImgs = $("#loreImgs"), loreSteps = $("#loreSteps"), loreProg = $("#loreProgress");
  loreImgs.innerHTML = D.lore.map((l, i) => `<img src="${l.img}" alt="" loading="lazy" class="${l.img.includes("castle") ? "contain" : ""}${i === 0 ? " on" : ""}">`).join("");
  loreSteps.innerHTML = D.lore.map((l, i) => `
    <article class="lore-step${i === 0 ? " on" : ""}" data-i="${i}" data-tone="${l.tone}">
      <span class="k">${esc(l.kicker)}</span>
      <h3>${esc(l.title)}</h3>
      <p>${esc(l.text)}</p>
    </article>`).join("");
  loreProg.innerHTML = D.lore.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("");
  const loreIO = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = +e.target.dataset.i;
      $$(".lore-step", loreSteps).forEach((s, j) => s.classList.toggle("on", j === i));
      $$("img", loreImgs).forEach((s, j) => s.classList.toggle("on", j === i));
      $$("i", loreProg).forEach((s, j) => s.classList.toggle("on", j <= i));
    });
  }, { rootMargin: "-40% 0px -40% 0px" });
  $$(".lore-step", loreSteps).forEach((s) => loreIO.observe(s));

  /* ---------- 多張圖片輪播：箭頭、圓點、滑動、鍵盤都可以切換；自動輪播（滑鼠停在上面時暫停） ---------- */
  function slides(list, title) {
    const n = list.length;
    return `<div class="slides" data-i="0" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(title)}的遊戲畫面（共 ${n} 張）">
      ${list.map((src, i) => `<img src="${src}" alt="${esc(title)}的遊戲畫面 ${i + 1} / ${n}" loading="lazy" class="${i === 0 ? "on" : ""}" draggable="false">`).join("")}
      <button class="sl-nav prev" type="button" aria-label="上一張" data-go="-1">‹</button>
      <button class="sl-nav next" type="button" aria-label="下一張" data-go="1">›</button>
      <span class="dots">${list.map((_, i) => `<button type="button" class="${i === 0 ? "on" : ""}" data-to="${i}" aria-label="第 ${i + 1} 張"></button>`).join("")}</span>
      <span class="sl-count">1 / ${n}</span>
    </div>`;
  }
  function slideTo(box, to) {
    const imgs = $$("img", box), dots = $$(".dots button", box), n = imgs.length;
    const i = ((to % n) + n) % n;
    box.dataset.i = i;
    box.dataset.t = Date.now();
    imgs.forEach((x, j) => { x.classList.toggle("on", j === i); if (j === i) x.loading = "eager"; });
    dots.forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-current", j === i ? "true" : "false"); });
    const c = $(".sl-count", box);
    if (c) c.textContent = `${i + 1} / ${n}`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".slides button");
    if (!b) return;
    e.stopPropagation();
    const box = b.closest(".slides");
    if (b.dataset.to !== undefined) slideTo(box, +b.dataset.to);
    else slideTo(box, +box.dataset.i + +b.dataset.go);
  });
  document.addEventListener("keydown", (e) => {
    const box = e.target.closest && e.target.closest(".slides");
    if (!box || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    slideTo(box, +box.dataset.i + (e.key === "ArrowRight" ? 1 : -1));
  });
  // 手機：左右滑動切換
  let sw = null;
  document.addEventListener("pointerdown", (e) => {
    const box = e.target.closest(".slides");
    if (box && !e.target.closest("button")) sw = { box, x: e.clientX, y: e.clientY };
  }, { passive: true });
  document.addEventListener("pointerup", (e) => {
    if (!sw) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) slideTo(sw.box, +sw.box.dataset.i + (dx < 0 ? 1 : -1));
    sw = null;
  }, { passive: true });
  setInterval(() => {
    if (reduced || document.hidden) return;
    $$(".slides").forEach((box) => {
      if (box.matches(":hover") || box.contains(document.activeElement)) return;
      if (Date.now() - (+box.dataset.t || 0) < 7000) return;
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      slideTo(box, +box.dataset.i + 1);
    });
  }, 4500);

  /* ---------- FEATURES ---------- */
  $("#featureGrid").innerHTML = D.features.map((f) => `
    <article class="feature tablet reveal">
      <div class="feature-img">${f.video
        ? `<video poster="${f.img}" muted loop playsinline preload="none" aria-label="${esc(f.title)}的遊戲影片"><source src="${f.video}.webm" type="video/webm"><source src="${f.video}.mp4" type="video/mp4"></video><span class="feature-play">● 遊戲實錄</span>`
        : f.imgs ? slides(f.imgs, f.title)
        : `<img src="${f.img}" alt="${esc(f.title)}的遊戲畫面" loading="lazy">`}<span class="feature-stat">${esc(f.stat)}</span></div>
      <div class="feature-body">
        <div class="feature-icon">${icon(f.icon)}</div>
        <span class="feature-en">${esc(f.en)}</span>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.text)}</p>
      </div>
    </article>`).join("");

  // 影片只在畫面上看得到時播放（省流量與效能）；減少動態效果時不自動播放
  const vIO = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && !reduced) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.35 });
  // 用 innerHTML 產生的 <video muted> 在 Chrome 不一定真的靜音（會擋自動播放），這裡再設定一次
  $$("#featureGrid video").forEach((v) => { v.muted = true; v.defaultMuted = true; vIO.observe(v); });

  /* ---------- WORLD ---------- */
  const map = $("#worldMap"), panel = $("#worldPanel");
  const ringSizes = [16, 32, 48, 64, 80, 96];
  let mapHtml = `<div class="map-orbit"></div>`;
  D.regions.filter((r) => r.ring !== undefined).sort((a, b) => b.ring - a.ring).forEach((r) => {
    const s = ringSizes[r.ring];
    const lab = r.ring === 0 ? "" : r.ring % 2 ? "top:0" : "top:100%";
    mapHtml += `<button class="ring${r.ring === 0 ? " core" : ""}" role="tab" data-r="${r.id}" aria-label="${esc(r.name)}"
      style="width:${s}%;height:${s}%;z-index:${10 - r.ring};--rc:${r.color};border-color:${r.color}55">
      <span class="ring-label" style="${lab};color:${r.color};border-color:${r.color}66">${esc(r.name)}</span></button>`;
  });
  mapHtml += `<i class="rift-line" aria-hidden="true"></i>`;
  D.regions.filter((r) => r.ring === undefined).forEach((r) => {
    mapHtml += `<button class="dim-node n${r.id}" role="tab" data-r="${r.id}" style="--rc:${r.color};border-color:${r.color};color:${r.color}">
      <span>${r.locked ? icon("lock") : ""}${esc(r.name)}<small>${esc(r.en)}</small></span></button>`;
  });
  map.innerHTML = mapHtml;

  function bossChip(id) {
    const b = bossById(id); if (!b) return "";
    const veiled = b.spoiler && !spoilerOn();
    return `<button class="wp-boss${veiled ? " hidden-boss" : ""}" data-boss="${b.id}"><img src="img/boss/${b.id}.webp" alt="" loading="lazy">${veiled ? "未知存在" : esc(b.name)}</button>`;
  }
  function showRegion(id) {
    const r = regionById(id);
    $$("[data-r]", map).forEach((b) => { const on = +b.dataset.r === id; b.classList.toggle("active", on); b.setAttribute("aria-selected", String(on)); });
    panel.className = "world-panel tablet";
    panel.innerHTML = `
      ${r.locked ? `<div class="wp-img locked"><span>？</span></div>` : `<div class="wp-img">${r.shots ? slides(r.shots, r.name) : `<img src="${r.shot}" alt="${esc(r.name)}">`}</div>`}
      <div class="wp-body">
        <span class="wp-en" style="color:${r.color}">${esc(r.en)}</span>
        <h3>${esc(r.name)}</h3>
        <p class="wp-tag">${esc(r.tag)}</p>
        <div class="wp-meta"><span class="chip gold">${esc(r.levels)}</span><span class="chip">${esc(r.chapter)}</span>${r.dim ? `<span class="chip">裂隙維度</span>` : ""}</div>
        <p>${esc(r.desc)}</p>
        ${r.bosses.length ? `<div class="wp-bosses">${r.bosses.map(bossChip).join("")}</div>` : ""}
      </div>`;
  }
  let currentRegion = 1;
  map.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) { currentRegion = +b.dataset.r; showRegion(currentRegion); } });
  panel.addEventListener("click", (e) => { const b = e.target.closest("[data-boss]"); if (b) openBoss(+b.dataset.boss, b); });

  /* ---------- BESTIARY ---------- */
  const grid = $("#bossGrid"), filters = $("#bossFilters"), spoiler = $("#spoilerToggle");
  const spoilerOn = () => spoiler.checked;
  const kindClass = (k) => (k === "最終決戰" ? "k-final" : k.includes("試煉") ? "k-trial" : k === "章節首領" ? "k-chapter" : "");
  const fRegions = D.regions.filter((r) => D.bosses.some((b) => b.region === r.id));
  filters.innerHTML = `<button class="filter active" data-f="all" role="tab" aria-selected="true">全部</button>` +
    fRegions.map((r) => `<button class="filter" data-f="${r.id}" role="tab" aria-selected="false">${esc(r.name)}</button>`).join("");
  function renderBosses() {
    grid.innerHTML = D.bosses.map((b) => {
      const veiled = b.spoiler && !spoilerOn();
      const r = regionById(b.region);
      return `<button class="boss-card tablet reveal in${veiled ? " veiled" : ""}" data-boss="${b.id}" data-region="${b.region}" style="--el:${b.el}">
        <div class="boss-art"><span class="lv">Lv.${veiled ? "???" : b.lv}</span><span class="kind ${kindClass(b.kind)}">${veiled ? "？？？" : esc(b.kind)}</span>
          <img src="img/boss/${b.id}.webp" alt="${veiled ? "未知存在" : esc(b.name)}" loading="lazy"></div>
        <div class="boss-meta"><h3>${veiled ? "未知存在" : esc(b.name)}</h3><p>${esc(r.name)}</p></div>
      </button>`;
    }).join("");
    applyFilter();
  }
  let curFilter = "all";
  function applyFilter() {
    $$(".boss-card", grid).forEach((c) => c.classList.toggle("hide", curFilter !== "all" && c.dataset.region !== curFilter));
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    curFilter = b.dataset.f;
    $$(".filter", filters).forEach((f) => { const on = f === b; f.classList.toggle("active", on); f.setAttribute("aria-selected", String(on)); });
    applyFilter();
  });
  spoiler.addEventListener("change", () => { renderBosses(); showRegion(currentRegion); });
  grid.addEventListener("click", (e) => { const c = e.target.closest(".boss-card"); if (c) openBoss(+c.dataset.boss, c); });
  // 卡片 3D 傾斜
  if (!reduced && matchMedia("(hover:hover)").matches) {
    grid.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".boss-card"); if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
    });
    grid.addEventListener("pointerout", (e) => { const c = e.target.closest(".boss-card"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });
  }
  renderBosses();
  showRegion(currentRegion);

  /* ---------- Boss 視窗 ---------- */
  const modal = $("#bossModal"), mcard = $("#bossModalCard");
  let lastFocus = null;
  const sigil = `<svg class="sigil" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="80"/><circle cx="100" cy="100" r="44"/><path d="M100 4L183 148H17z"/><path d="M100 196L17 52h166z"/></svg>`;
  function openBoss(id, from) {
    const b = bossById(id), r = regionById(b.region);
    const veiled = b.spoiler && !spoilerOn();
    lastFocus = from || document.activeElement;
    mcard.className = "modal-card tablet";
    mcard.style.setProperty("--el", b.el);
    mcard.innerHTML = veiled ? `
      <button class="bm-close" data-close aria-label="關閉">${icon("close")}</button>
      <div class="bm-art">${sigil}<img src="img/boss/${b.id}.webp" alt="" style="filter:brightness(0) drop-shadow(0 0 8px #9b7ce6)"></div>
      <div class="bm-body">
        <span class="wp-en">${esc(r.en)}</span>
        <h3 id="bmName">未知存在</h3>
        <p class="bm-intro">它仍藏在霧潮深處。這是終章的敵人，為了保留冒險的驚喜，預設不顯示。</p>
        <p class="bm-intro">想先一睹真面目，可以打開圖鑑上方的「顯示終章劇透」。</p>
      </div>` : `
      <button class="bm-close" data-close aria-label="關閉">${icon("close")}</button>
      <div class="bm-art">${sigil}<img src="img/boss/${b.id}.webp" alt="${esc(b.name)}"></div>
      <div class="bm-body">
        <span class="wp-en">${esc(r.name)} · ${esc(b.kind)}</span>
        <h3 id="bmName">${esc(b.name)}</h3>
        <div class="wp-meta"><span class="chip gold">Lv.${b.lv}</span><span class="chip">體型 ${esc(b.size)}</span><span class="chip">${esc(r.chapter)}</span></div>
        <p class="bm-intro">${esc(b.intro)}</p>
        <div class="bm-skills"><h4>SKILLS · 專屬技能</h4><ul>${b.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
        <div class="bm-ult"><h4>ULTIMATE · 大招</h4><b>${esc(b.ult)}</b><p>${esc(b.hint)}</p></div>
      </div>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".bm-close", mcard).focus();
  }
  function closeBoss() {
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeBoss(); });
  addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeBoss();
    if (e.key === "Tab") { e.preventDefault(); $(".bm-close", mcard).focus(); }
  });

  /* ---------- DOWNLOAD ---------- */
  $("#dlVersion").innerHTML = `
    <div class="big"><span>LATEST VERSION</span><b>v${esc(C.version)}</b></div>
    <div><span>UPDATED</span><b>${esc(C.releaseDate)}</b></div>
    <div><span>MINECRAFT</span><b>${esc(C.minecraft)}</b></div>
    <div><span>LOADER</span><b>${esc(C.loader)}</b></div>`;
  const dl = C.downloads || {};
  $("#dlButtons").innerHTML = ["client", "server"].map((k, i) => {
    const d = dl[k]; if (!d) return "";
    const ok = isUrl(d.url);
    return `<a class="btn ${i === 0 ? "btn-gold" : "btn-ghost"} dl-btn${ok ? "" : " is-off"}" ${ok ? `href="${esc(d.url)}" rel="noopener"` : `aria-disabled="true" role="link" tabindex="0"`}>
      ${icon("download")}<span>${esc(d.label)}</span><small>${ok ? esc(d.file) + " · " + esc(d.size) : "下載連結即將開放 · " + esc(d.size)}</small></a>`;
  }).join("") + `<p class="dl-note">看看這一版改了什麼？<a href="#updates">更新日誌</a></p>`;
  $$(".dl-btn.is-off").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
  $("#serverInfo").textContent = C.serverInfo ? " 多人連線：" + C.serverInfo : " 多人連線方式請見社群公告。";
  $("#keyList").innerHTML = D.keys.map(([k, v]) => `<li><kbd>${esc(k)}</kbd>${esc(v)}</li>`).join("");
  $("#faqList").innerHTML = D.faq.map(([q, a], i) => `
    <div class="qa reveal">
      <button aria-expanded="false" aria-controls="qa${i}" id="qb${i}"><span>${esc(q)}</span><i aria-hidden="true"></i></button>
      <div class="ans" id="qa${i}" role="region" aria-labelledby="qb${i}"><div><p>${esc(a)}</p></div></div>
    </div>`).join("");
  $("#faqList").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const qa = b.parentElement, open = !qa.classList.contains("open");
    qa.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
  });

  /* ---------- UPDATES ---------- */
  const TAGS = { new: "新增內容", quest: "任務", boss: "怪物與 Boss", system: "系統改動", fix: "修復" };
  $("#tagLegend").innerHTML = Object.entries(TAGS).map(([k, v]) => `<span class="tag ${k}">${v}</span>`).join("");
  const SHOW = 4;
  $("#timeline").innerHTML = D.changelog.map((c, i) => `
    <li class="tl-item reveal${i === 0 ? " latest" : ""}${i >= SHOW ? " old" : ""}">
      <div class="tl-date"><b>v${esc(c.v)}</b><span>${esc(c.date)}</span></div>
      <article class="tl-card tablet"><i class="tl-dot"></i>
        <h3>${esc(c.title)}${i === 0 ? "<em>LATEST</em>" : ""}</h3>
        <ul>${c.items.map(([t, s]) => `<li><span class="tag ${t}">${TAGS[t]}</span><span>${esc(s)}</span></li>`).join("")}</ul>
      </article>
    </li>`).join("");
  const more = $("#moreUpdates");
  if (D.changelog.length <= SHOW) more.remove();
  else more.addEventListener("click", () => {
    const tl = $("#timeline"), ex = tl.classList.toggle("expanded");
    $$(".tl-item.old", tl).forEach((li) => li.classList.add("in"));
    more.querySelector("span").textContent = ex ? "收合較早的版本" : "顯示較早的版本";
  });

  /* ---------- SUPPORT ---------- */
  const sb = $("#supportBtn");
  if (isUrl(C.supportUrl)) sb.href = C.supportUrl;
  else {
    sb.classList.add("is-off"); sb.removeAttribute("href"); sb.setAttribute("aria-disabled", "true");
    sb.title = "支持連結即將開放";
    sb.addEventListener("click", (e) => e.preventDefault());
  }

  /* ---------- COMMUNITY ---------- */
  const cm = C.community || {};
  const guilds = [
    ["discord", "Discord 公會大廳", "與其他冒險者組隊、聊天，第一時間收到更新消息。", cm.discord, "加入 Discord", "main"],
    ["globe", cm.socialName || "社群平台", "遊戲畫面、開發花絮與活動消息。", cm.social, "前往追蹤"],
    ["bug", "Bug 回報", "遇到問題？附上啟動器的診斷報告會更快找到原因。", cm.bugReport, "回報問題"],
    ["bulb", "玩家建議", "想看到什麼新區域、新 Boss 或新系統？告訴我們。", cm.suggestion, "提出建議"],
    ["feather", "冒險心得分享", "分享你的冒險故事、截圖與攻略。", cm.share, "分享心得"],
    ["bell", "開發者公告", "版本更新、維護時間與開發進度。", cm.announcements, "查看公告"]
  ];
  $("#guildGrid").innerHTML = guilds.map(([ic, t, d, url, go, cls]) => {
    const ok = isUrl(url);
    const tagName = ok ? "a" : "div";
    return `<${tagName} class="guild tablet reveal ${cls || ""}" ${ok ? `href="${esc(url)}" target="_blank" rel="noopener"` : ""}>
      <span class="guild-icon">${icon(ic)}</span>
      <div><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="go${ok ? "" : " soon"}">${ok ? esc(go) + " " + icon("arrow") : "即將開放"}</span></div>
    </${tagName}>`;
  }).join("");

  $("#footVer").textContent = `· 喵域傳說 v${C.version}`;

  /* ---------- 捲動淡入 ---------- */
  const rIO = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rIO.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  $$(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 0.08 + "s"; rIO.observe(el); });
})();

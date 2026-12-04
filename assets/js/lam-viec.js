/* Trang "Chúng mình làm việc": ảnh xếp như bản đồ, nối nhau bằng mũi tên nét đứt,
   hiện lần lượt theo thứ tự khi cuộn tới. Dữ liệu: DATA.journey (assets/js/data.js) */
(() => {
  const $ = id => document.getElementById(id);
  const J = DATA.journey, N = J.stops.length;
  const SVGNS = "http://www.w3.org/2000/svg";

  $("teamName").textContent = DATA.teamName;
  $("teamAlias").textContent = "· " + DATA.teamAlias;
  $("jTitle").textContent = J.title;
  $("jSub").textContent = J.sub;
  $("foot").textContent = DATA.foot;
  document.documentElement.classList.add("js-seq");

  /* ----- Dựng các điểm dừng ----- */
  const stopsEl = $("stops"), map = $("map"), svg = $("routes");
  const src = p => J.version ? `${p}?v=${J.version}` : p;   // chống bộ nhớ đệm khi thay ảnh
  stopsEl.innerHTML = J.stops.map((s, i) => {
    const no = String(i + 1).padStart(2, "0");
    const media = s.video
      ? `<div class="vthumb"><video src="${src(s.video)}" muted loop playsinline autoplay preload="metadata" aria-label="Video chúng mình làm việc"></video><span class="vplay" aria-hidden="true">▶</span></div>`
      : `<img src="${src(s.img)}" alt="Chúng mình làm việc – ảnh ${i + 1}">`;
    return `<li class="stop${s.video ? " is-video" : ""}" style="--rot:${i % 2 ? 2 : -2}deg">
      <figure ${s.video ? `data-video="${src(s.video)}"` : `data-full="${src(s.img)}"`}>
        ${media}
        <figcaption><span class="pin"><b>${no}</b></span>${s.caption || ""}</figcaption>
      </figure></li>`;
  }).join("");
  const stops = [...stopsEl.children];
  const isVid = i => stops[i].classList.contains("is-video");

  /* ----- Bố cục zic-zắc như bản đồ ----- */
  const WIDE = [0, .62, .12, .88, .35, 1, .08, .7, .3];   // vị trí ngang (0 = trái, 1 = phải)
  const NARROW = [0, 1];
  function layout() {
    const W = stopsEl.clientWidth, c = stops[0].offsetWidth, free = Math.max(0, W - c);
    const pat = W > 700 ? WIDE : NARROW;
    const f = i => pat[i % pat.length];
    // Thẻ video (khung ngang, rộng hơn) đặt giữa bản đồ; ảnh thì xếp zic-zắc
    stops.forEach((s, i) => {
      s.style.marginLeft = isVid(i) ? Math.max(0, W - s.offsetWidth) / 2 + "px" : f(i) * free + "px";
    });
    // Chỉ cho các ảnh chồng nhau theo chiều dọc khi các ảnh liền kề không đè lên nhau theo chiều ngang
    let minGap = Infinity;
    for (let i = 0; i < N - 1; i++) {
      if (isVid(i) || isVid(i + 1)) continue;
      minGap = Math.min(minGap, Math.abs(f(i) - f(i + 1)) * free - c);
    }
    const h = stops[0].offsetHeight;
    map.style.setProperty("--overlap", minGap > 24 ? -(h * 0.38) + "px" : "64px");
    drawRoutes();
  }

  /* ----- Mũi tên "---->" từ đuôi ảnh này tới đầu ảnh kế tiếp ----- */
  function drawRoutes() {
    svg.querySelectorAll(".route-wrap").forEach(g => g.remove());
    // Dùng offset (không bị ảnh hưởng bởi hiệu ứng dịch/thu nhỏ khi ảnh chưa hiện)
    const box = el => {
      const f = el.querySelector("figure");
      const l = stopsEl.offsetLeft + el.offsetLeft + f.offsetLeft, t = stopsEl.offsetTop + el.offsetTop + f.offsetTop;
      return { l, t, r: l + f.offsetWidth, b: t + f.offsetHeight, w: f.offsetWidth, h: f.offsetHeight };
    };
    for (let i = 0; i < N - 1; i++) {
      const a = box(stops[i]), b = box(stops[i + 1]);
      let d;
      if (b.l > a.r + 16 || b.r < a.l - 16) {                // hai ảnh lệch ngang: nối cạnh bên
        const dir = b.l > a.r ? 1 : -1;
        const sx = dir > 0 ? a.r + 6 : a.l - 6, sy = a.t + a.h * 0.72;
        const ex = dir > 0 ? b.l - 12 : b.r + 12, ey = b.t + b.h * 0.3;
        const k = Math.max(40, Math.abs(ex - sx) * 0.45);
        d = `M${sx} ${sy} C${sx + dir * k} ${sy + 30}, ${ex - dir * k} ${ey - 30}, ${ex} ${ey}`;
      } else {                                               // xếp dọc: nối đáy → đỉnh
        const sx = a.l + a.w / 2, sy = a.b + 6, ex = b.l + b.w / 2, ey = b.t - 26;
        d = `M${sx} ${sy} C${sx} ${sy + 40}, ${ex} ${ey - 40}, ${ex} ${ey}`;
      }
      const g = document.createElementNS(SVGNS, "g");
      g.setAttribute("class", "route-wrap" + (stops[i + 1].classList.contains("show") ? " show done" : ""));
      g.innerHTML = `<mask id="rm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <path class="reveal" d="${d}" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/></mask>
        <path class="route" d="${d}" mask="url(#rm${i})" marker-end="url(#arrowhead)"/>`;
      svg.appendChild(g);
      const rv = g.querySelector(".reveal"), len = rv.getTotalLength() + 20;
      rv.style.strokeDasharray = len;
      rv.style.strokeDashoffset = g.classList.contains("done") ? 0 : len;
    }
  }

  /* ----- Hiện lần lượt: mũi tên chạy tới rồi ảnh kế tiếp mới hiện ----- */
  const seen = new Set();
  let shown = 0, busy = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function run() {
    if (busy) return; busy = true;
    while (shown < N && (seen.has(shown) || [...seen].some(i => i > shown))) {
      const fast = [...seen].some(i => i > shown + 1);       // cuộn nhanh thì rút ngắn thời gian
      if (shown > 0) {
        const g = svg.querySelectorAll(".route-wrap")[shown - 1];
        if (g) { g.classList.add("show"); await wait(fast ? 250 : 750); g.classList.add("done"); }
      }
      stops[shown].classList.add("show");
      shown++;
      await wait(fast ? 120 : 380);
    }
    busy = false;
  }
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { seen.add(stops.indexOf(e.target)); } });
    run();
  }, { threshold: 0.35 });
  stops.forEach(s => io.observe(s));

  /* Bố cục lại khi ảnh tải xong / đổi kích thước cửa sổ */
  let t;
  const relayout = () => { clearTimeout(t); t = setTimeout(layout, 60); };
  stopsEl.querySelectorAll("img").forEach(img => img.complete || img.addEventListener("load", relayout));
  stopsEl.querySelectorAll("video").forEach(v => v.readyState >= 1 || v.addEventListener("loadedmetadata", relayout));
  addEventListener("resize", relayout);
  layout();

  /* ----- Bấm vào ảnh để phóng to / bấm vào video để xem có tiếng ----- */
  const zImg = $("jzImg"), zVid = $("jzVid"), zoom = $("jzoom");
  stopsEl.addEventListener("click", e => {
    const fig = e.target.closest("figure"); if (!fig) return;
    if (fig.dataset.video) {
      zImg.hidden = true; zVid.hidden = false;
      zVid.src = fig.dataset.video; zVid.currentTime = 0;
      zoom.showModal(); zVid.play().catch(() => {});
    } else {
      zVid.hidden = true; zImg.hidden = false;
      zImg.src = fig.dataset.full; zImg.alt = fig.querySelector("img").alt;
      zoom.showModal();
    }
  });
  zoom.addEventListener("close", () => { zVid.pause(); });
  $("jzClose").onclick = () => zoom.close();
  zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
})();

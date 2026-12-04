/* Trang Thực trạng – dựng nội dung từ DATA.reality (assets/js/data.js) */
(() => {
  const $ = id => document.getElementById(id);
  const R = DATA.reality;
  const pct = (v, d) => v.toLocaleString("vi-VN", { minimumFractionDigits: d ?? (v % 1 ? 1 : 0), maximumFractionDigits: d ?? 2 }) + "%";
  const pct2 = v => pct(v, 2);   // nguyên nhân tai nạn: giữ 2 chữ số thập phân như số liệu gốc

  $("teamName").textContent = DATA.teamName;
  $("teamAlias").textContent = "· " + DATA.teamAlias;
  $("foot").textContent = DATA.foot;

  /* 1. Tổng quan */
  const words = R.title.split(" ");
  $("rTitle").innerHTML = `${words.slice(0, 2).join(" ")}<span>${words.slice(2).join(" ")}</span>`;
  $("rSub").textContent = R.subtitle;

  /* 2. Số liệu tổng quan */
  $("bigStats").innerHTML = R.stats.map(s =>
    `<div class="rv"><dt>${s.k}</dt><dd><span data-count="${s.v}">${s.v}</span><small>${s.unit}</small></dd><span class="when">${s.t}</span></div>`).join("");

  /* 3. Nguyên nhân tai nạn – thanh ngang, trục 0–35% */
  const C = R.causes, MAX = 35, ticks = [0, 10, 20, 30];
  $("cTitle").textContent = C.title;
  $("cNote").textContent = C.note;
  const top = C.items.reduce((a, b) => (b.v > a.v ? b : a));
  $("hbars").innerHTML =
    `<li aria-hidden="true" class="grid" style="display:block">${ticks.map(t => `<i style="left:${t / MAX * 100}%"></i><span style="left:${t / MAX * 100}%">${t}%</span>`).join("")}</li>` +
    C.items.map((it, i) => `<li class="${it === top ? "top" : ""}" style="--i:${i}">
        <span class="lab">${it.k}</span>
        <span class="track" tabindex="0" data-tip="<b>${pct2(it.v)}</b>${it.k}">
          <span class="fill" style="width:${it.v / MAX * 100}%"></span><span class="val">${pct2(it.v)}</span>
        </span></li>`).join("");
  $("cTable").innerHTML = `<tr><th>Nguyên nhân</th><th>Tỷ lệ</th></tr>` + C.items.map(it => `<tr><td>${it.k}</td><td>${pct2(it.v)}</td></tr>`).join("");
  $("cTop").textContent = pct2(top.v);
  $("cTopLabel").textContent = top.k + " – nguyên nhân hàng đầu";
  $("cText").textContent = C.text;

  /* 4. Phương tiện cá nhân – waffle 10×10 */
  const V = R.vehicles;
  $("waffle").setAttribute("aria-label", `Xe máy chiếm ${V.shareLabel} tổng số phương tiện cơ giới`);
  $("waffle").innerHTML = Array.from({ length: 100 }, (_, i) => {
    const filled = i >= 100 - V.share;   // tô từ dưới lên
    const d = `style="--i:${99 - i}"`;   // hiệu ứng tô dần từ dưới lên
    return filled ? `<i ${d} data-tip="<b>Xe máy</b>${V.shareLabel} tổng số phương tiện cơ giới"></i>`
                  : `<i class="rest" ${d} data-tip="<b>Phần còn lại</b>Không phân tích chi tiết"></i>`;
  }).join("");
  $("vNum").innerHTML = `&gt;${V.share}%<small>tổng số phương tiện cơ giới tại Việt Nam là xe máy</small>`;
  $("vSrc").textContent = V.source + ".";
  $("vText").innerHTML = V.text.map(p => `<p>${p}</p>`).join("");

  /* 5. Giao thông công cộng – cột, trục 0–60% */
  const T = R.transit, TMAX = 60;
  $("tTitle").textContent = T.title;
  $("vbars").innerHTML =
    `<div class="grid" aria-hidden="true">${[0, 20, 40, 60].map(t => `<i style="bottom:${t / TMAX * 100}%"></i><span style="bottom:${t / TMAX * 100}%;transform:translateY(50%)">${t}%</span>`).join("")}</div>` +
    T.items.map((it, i) => `<div class="col${it.current ? " current" : ""}" style="--i:${i}" tabindex="0" data-tip="<b>${pct(it.v)}</b>${it.k}">
        <span class="val">${pct(it.v)}</span>
        <span class="fill" style="height:${it.v / TMAX * 100}%"></span>
        <span class="lab">${it.k}</span></div>`).join("");
  $("tTable").innerHTML = `<tr><th>Chỉ tiêu</th><th>Tỷ lệ đáp ứng</th></tr>` + T.items.map(it => `<tr><td>${it.k}</td><td>${pct(it.v)}</td></tr>`).join("");
  const cur = T.items.find(i => i.current), low = T.items[1];
  $("tText").innerHTML = `<p class="gap-note"><b>+${(low.v - cur.v).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} điểm %</b><span>khoảng cách giữa hiện trạng và mục tiêu thấp</span></p>` + T.text.map(p => `<p>${p}</p>`).join("");

  /* 6. Hạ tầng */
  const I = R.infra;
  $("iTitle").textContent = I.title;
  $("iStats").innerHTML = I.stats.map(s => `<div class="rv"><dt>${s.k}</dt><dd><span data-count="${s.v}">${s.v}</span><small>${s.unit}</small></dd><span class="when">${I.t}</span></div>`).join("");
  $("iText").textContent = I.text;

  /* 7. Thách thức */
  const ICONS = {
    jam: `<svg viewBox="0 0 32 32" fill="none" stroke="#DBF2FC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h10l-1.5-4h-7z"/><circle cx="6" cy="16" r="1.6"/><circle cx="11" cy="16" r="1.6"/><path d="M17 14h12l-1.5-4h-9z"/><circle cx="20" cy="16" r="1.6"/><circle cx="26" cy="16" r="1.6"/><path d="M8 26h10l-1.5-4h-7z"/><circle cx="11" cy="28" r="1.4"/><circle cx="16" cy="28" r="1.4"/><path d="M22 22v6"/></svg>`,
    road: `<svg viewBox="0 0 32 32" fill="none" stroke="#DBF2FC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3 4 29M22 3l6 26M16 5v4M16 14v4M16 23v4"/></svg>`,
    bus: `<svg viewBox="0 0 32 32" fill="none" stroke="#DBF2FC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="20" height="21" rx="3"/><path d="M6 15h20M10 25v3M22 25v3"/><circle cx="11" cy="20" r="1.3"/><circle cx="21" cy="20" r="1.3"/></svg>`,
    air: `<svg viewBox="0 0 32 32" fill="none" stroke="#DBF2FC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 22a5 5 0 0 1 0-10 7 7 0 0 1 13.5 1.5A4.5 4.5 0 0 1 22 22z"/><path d="M6 27h14M23 27h3"/></svg>`
  };
  $("chal").innerHTML = R.challenges.map((c, i) =>
    `<li class="rv"><span class="ic" aria-hidden="true">${ICONS[c.icon] || ""}</span><span class="no">0${i + 1}</span><h3>${c.k}</h3><p>${c.v}</p></li>`).join("");

  if (R.sources && R.sources.length) {
    $("sources").hidden = false;
    $("sources").innerHTML = "Nguồn số liệu: " + R.sources.map(s => s.href ? `<a href="${s.href}" target="_blank" rel="noopener">${s.k}</a>` : s.k).join(" · ");
  }

  /* Tooltip khi rê chuột / focus vào cột, thanh, ô */
  const tt = $("tt");
  const show = (el, x, y) => {
    tt.innerHTML = el.dataset.tip; tt.classList.add("show");
    const r = tt.getBoundingClientRect();
    tt.style.left = Math.min(window.innerWidth - r.width - 8, x + 14) + "px";
    tt.style.top = Math.max(8, y - r.height - 12) + "px";
  };
  document.addEventListener("mousemove", e => {
    const el = e.target.closest("[data-tip]");
    if (el) show(el, e.clientX, e.clientY); else tt.classList.remove("show");
  });
  document.addEventListener("focusin", e => {
    const el = e.target.closest("[data-tip]");
    if (!el) return tt.classList.remove("show");
    const r = el.getBoundingClientRect(); show(el, r.left + r.width / 2, r.top);
  });
  document.addEventListener("focusout", () => tt.classList.remove("show"));

  /* Hiệu ứng: thẻ hiện dần (so le) + số đếm lên khi mục xuất hiện.
     Chấm điều hướng và class .in-view do assets/js/screens.js xử lý. */
  document.querySelectorAll(".screen").forEach(sec =>
    sec.querySelectorAll(".rv").forEach((el, i) => el.style.setProperty("--d", i * 90 + "ms")));

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countUp = el => {
    const raw = el.dataset.count;                         // ví dụ "18.371", "~9,5", "17,8"
    const prefix = raw.match(/^[^\d]*/)[0];
    const num = raw.slice(prefix.length);
    const dec = (num.split(",")[1] || "").length;
    const target = parseFloat(num.replace(/\./g, "").replace(",", "."));
    if (still || !isFinite(target)) return;
    const fmt = v => prefix + v.toLocaleString("vi-VN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const t0 = performance.now(), dur = 1100;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? fmt(target * e) : raw;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  document.addEventListener("inview", e => e.target.querySelectorAll("[data-count]").forEach(countUp));
})();

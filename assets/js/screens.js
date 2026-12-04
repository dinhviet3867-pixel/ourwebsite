/* Dùng chung cho các trang chia mục full-screen (index.html, thuc-trang.html)
   - Dựng chấm điều hướng (#dots) từ các .screen
   - Đánh dấu mục đang xem trên #dots và #links (nếu có)
   - Gắn class .in-view cho mục đã hiện (dùng cho hiệu ứng) và phát sự kiện "screenchange" */
(() => {
  const screens = [...document.querySelectorAll(".screen")];
  if (!screens.length) return;
  document.documentElement.classList.add("js-anim");

  const dots = document.getElementById("dots");
  if (dots) dots.innerHTML = screens.map(s => `<a href="#${s.id}" aria-label="${s.dataset.label}"><span>${s.dataset.label}</span></a>`).join("");

  const mark = id => document.querySelectorAll("#links a, #dots a")
    .forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));

  // Mục đang xem: chiếm phần lớn màn hình
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      mark(e.target.id);
      document.dispatchEvent(new CustomEvent("screenchange", { detail: e.target.id }));
    });
  }, { threshold: 0.55 });

  // Kích hoạt hiệu ứng khi mục bắt đầu xuất hiện (chạy một lần)
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in-view");
      e.target.dispatchEvent(new CustomEvent("inview", { bubbles: true }));
      reveal.unobserve(e.target);
    });
  }, { threshold: 0.2 });

  screens.forEach(s => { spy.observe(s); reveal.observe(s); });
})();

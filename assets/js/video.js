/* Trang Video giới thiệu
   - Phát video chính thức nếu DATA.product.video.file có giá trị
   - Cho phép chọn / kéo thả video từ máy để xem thử ngay trên trình duyệt (không tải lên web) */
(() => {
  const $ = id => document.getElementById(id);
  const V = DATA.product.video;
  const player = $("player"), empty = $("empty"), now = $("now"), back = $("back");
  let localUrl = null;

  $("teamName").textContent = DATA.teamName;
  $("teamAlias").textContent = "· " + DATA.teamAlias;
  $("vTitle").textContent = V.title;
  $("vSub").textContent = V.sub;
  $("foot").textContent = DATA.foot;

  const show = (src, label) => {
    empty.hidden = true; player.hidden = false;
    player.src = src;
    now.hidden = !label; now.innerHTML = label || "";
  };

  function official() {
    if (localUrl) { URL.revokeObjectURL(localUrl); localUrl = null; }
    back.hidden = true;
    if (V.file) {
      if (V.poster) player.poster = V.poster;
      show(V.file, "");
    } else {
      player.removeAttribute("src"); player.load();
      player.hidden = true; empty.hidden = false; now.hidden = true;
    }
  }

  function playLocal(file) {
    if (!file) return;
    if (!file.type.startsWith("video/")) { alert("File này không phải video. Hãy chọn file MP4, WebM hoặc MOV."); return; }
    if (localUrl) URL.revokeObjectURL(localUrl);
    localUrl = URL.createObjectURL(file);
    player.removeAttribute("poster");
    const name = document.createElement("span"); name.textContent = file.name;   // tránh chèn HTML từ tên file
    show(localUrl, `<b>Đang xem thử:</b> ${name.innerHTML}`);
    back.hidden = false;
    player.play().catch(() => {});
  }

  $("file").addEventListener("change", e => { playLocal(e.target.files[0]); e.target.value = ""; });
  back.addEventListener("click", official);

  // Kéo thả
  const drop = $("drop");
  ["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => playLocal(e.dataTransfer.files[0]));
  // Thả ra ngoài khung cũng nhận, tránh trình duyệt mở file sang tab khác
  addEventListener("dragover", e => e.preventDefault());
  addEventListener("drop", e => { e.preventDefault(); if (!drop.contains(e.target)) playLocal(e.dataTransfer.files[0]); });

  official();
})();

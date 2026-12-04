/* Trang Video giới thiệu: phát video chính thức (DATA.product.video.file) */
(() => {
  const $ = id => document.getElementById(id);
  const P = DATA.product, V = P.video;

  $("teamName").textContent = DATA.teamName;
  $("teamAlias").textContent = "· " + DATA.teamAlias;
  $("vTitle").textContent = V.title;
  $("foot").textContent = DATA.foot;

  // Trang trí theo chủ đề: mũ, thông số, thông điệp
  $("helmetImg").src = P.img;
  $("soon").textContent = P.soon;
  $("pName").textContent = P.name;
  $("specs").innerHTML = P.specs.map(s => `<li><b>${s.v}</b><span>${s.l}</span></li>`).join("");
  $("quote").textContent = DATA.quote;

  // Video
  if (V.file) {
    const player = $("player");
    if (V.poster) player.poster = V.poster;
    player.src = V.file;
    player.hidden = false;
    $("empty").hidden = true;
  }
})();

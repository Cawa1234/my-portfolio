// ======== 图片放大 / 视频播放 灯箱（塔内弹窗 & 图鉴页共用） ========
(function () {
  const lb = document.createElement("div");
  lb.id = "lightbox";
  lb.innerHTML = `<button id="lb-close">✕</button><div id="lb-content"></div>`;
  document.body.appendChild(lb);
  const content = lb.querySelector("#lb-content");
  const close = () => { lb.classList.remove("on"); content.innerHTML = ""; };
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  lb.querySelector("#lb-close").onclick = close;
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // 静态页面里的视频卡片补播放角标
  document.querySelectorAll(".stk.vid").forEach(f => {
    if (!f.querySelector(".play")) f.insertAdjacentHTML("beforeend", '<i class="play"></i>');
  });

  document.addEventListener("click", e => {
    const fig = e.target.closest(".stk");
    if (!fig) return;
    const v = fig.dataset.v;
    if (v) {                                          // 视频
      content.innerHTML =
        `<video src="assets/video/${v}" controls autoplay playsinline></video>`;
    } else {
      const img = fig.querySelector("img");
      if (!img) return;
      content.innerHTML = `<img src="${img.src}">`;   // 图片放大
    }
    lb.classList.add("on");
  });
})();

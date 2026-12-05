// ======== 游戏 HUD：进度条 / 爱心 / 章节标签 ========
const sections = [...document.querySelectorAll("section[data-idx]")];
const hearts = [...document.querySelectorAll("#hud .hearts img")];
const pfill = document.getElementById("pfill");
const pnum = document.getElementById("pnum");
const slabel = document.getElementById("slabel");
const HEART = "assets/gen/heart.png", HEART_E = "assets/gen/heart_empty.png";
const TOTAL = sections.length;

let cur = 1;
function onScroll() {
  const mid = window.scrollY + innerHeight * 0.45;
  let idx = 1, ch = 0, label = "START";
  for (const s of sections) {
    if (s.offsetTop <= mid) {
      idx = +s.dataset.idx;
      ch = +s.dataset.ch;
      label = s.dataset.label;
    }
  }
  // 滚动进度
  const doc = document.documentElement;
  const frac = Math.min(1, window.scrollY / (doc.scrollHeight - innerHeight));
  pfill.style.width = (frac * 100).toFixed(1) + "%";
  pnum.textContent = `${idx}/${TOTAL}`;
  if (label !== slabel.textContent) {
    slabel.textContent = label;
    const th = sections.find(s => s.dataset.label === label);
    slabel.style.setProperty("--ac", th ? getComputedStyle(th).getPropertyValue("--ac") || "#b46a32" : "#b46a32");
  }
  // 爱心 = 已到达的章节数
  hearts.forEach((h, i) => { h.src = i < ch ? HEART : HEART_E; });
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ======== 点击进入 → 目录 ========
document.getElementById("enter").addEventListener("click", () =>
  document.getElementById("contents").scrollIntoView({ behavior: "smooth" }));

// ======== 揭示动画 ========
const io = new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, .panel.big, .stage-card").forEach(el => {
  el.classList.add("reveal");
  io.observe(el);
});

// 截图调试：?y=像素值 直接定位（无头浏览器用 transform 平移）
const qp = new URLSearchParams(location.search).get("y");
if (qp) addEventListener("load", () => {
  document.querySelectorAll(".reveal").forEach(e => e.classList.add("on"));
  document.body.style.transform = `translateY(${-qp}px)`;
});

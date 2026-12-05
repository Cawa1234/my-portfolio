// ==================== 魔塔 · 作品集 ====================
// 地图符号: #墙 .地板 P玩家 S楼梯 N NPC
// Y B R 黄/蓝/红门   y b r 钥匙
// G攻击宝石 D防御宝石 h药水 w剑 e盾 $金币
// 1史莱姆 2蝙蝠 3骷髅 4魔王
"use strict";

const TS = 52;                       // 每格 CSS 像素
const MT = {                          // 怪物数值
  1: { name: "史莱姆", hp: 35, atk: 12, def: 2, gold: 20, card: "fest_art" },
  2: { name: "蝙蝠",   hp: 55, atk: 18, def: 5, gold: 35, card: "rail_intl" },
  3: { name: "骷髅",   hp: 90, atk: 24, def: 8, gold: 50, card: "dsn_bag" },
  4: { name: "魔王",   hp: 200, atk: 30, def: 10, gold: 200, card: "clear" },
};

const FLOORS = [
  {
    name: "1F · 活动策划执行", floor: "floor1", npc: "twin",
    mons: ["fest_art", "fest_press", "fest_misc"],
    npcText: "欢迎来到**人生攻略解锁中**！我是活动策划担当——这座塔的每一层都是我的作品。前方的**黄门**后面是大型活动企划，史莱姆们守着支线故事，打败它们就能看哦！",
    map: [
      "###########",
      "#...G.h.y.#",
      "#.##.##.#.#",
      "#N....#.1.#",
      "##.#D.##.##",
      "#.1..#..Y.#",
      "#.##.#.#..#",
      "#..#...#.##",
      "##.P.1.#..#",
      "#..$..#..S#",
      "###########",
    ],
  },
  {
    name: "2F · 内容创意策划", floor: "floor2", npc: "star",
    mons: ["rail_spring", "rail_intl", "rail_asian"],
    npcText: "这层是**内容创意策划**！三扇门后面分别是**新闻采写、视频制作、选题策划**，钥匙散在层里，蝙蝠们守着我在各家媒体的实战故事~",
    map: [
      "###########",
      "#.y.G.2.Y.#",
      "#.##.##.###",
      "#..N....B.#",
      "#.##.##.###",
      "#.b..2..R.#",
      "#.##.##.###",
      "#..2..w...#",
      "#.D..#..#.#",
      "#TP.$.r..S#",
      "###########",
    ],
  },
  {
    name: "3F · 视觉设计", floor: "floor3", npc: "bob",
    mons: ["dsn_bag", "dsn_visual", "dsn_ppt"],
    npcText: "3 层是**视觉设计**装备库！门后是**品牌物料**和**海报主视觉**两栏图鉴，骷髅们看着比较凶，其实很好说话（大概）。",
    map: [
      "###########",
      "#.e..3..Y.#",
      "#.##.##.###",
      "#..G.N..B.#",
      "#.##.##.###",
      "#.b..3..y.#",
      "#.##.##.#.#",
      "#..3..G...#",
      "#.##.##.#.#",
      "#TP.$....S#",
      "###########",
    ],
  },
  {
    name: "4F · 新媒体运营", floor: "floor4", npc: "long",
    mons: ["acct_ops", "bili_story", "intl_case"],
    npcText: "最后一层，**新媒体运营**！门后是公众号运营数据和 B 站二创。魔王堵在出口——它不是对手，是**结局**，打赢就通关！",
    map: [
      "###########",
      "#.h..G..Y.#",
      "#.##.##.###",
      "#..N..3.B.#",
      "#.##.##.###",
      "#.y..3..b.#",
      "#.##.##.#.#",
      "#..3..G...#",
      "#.##.##.#4#",
      "#TP.$..##S#",
      "###########",
    ],
  },
];

const TILE_IMG = {
  "#": "wall", y: "key_y", b: "key_b", r: "key_r",
  Y: "door_y", B: "door_b", R: "door_r",
  G: "gem_r", D: "gem_b", h: "potion", w: "sword", e: "shield",
  $: "coin", S: "stairs_up", T: "stairs_dn", N: null,
  1: "m_slime", 2: "m_bat", 3: "m_skel", 4: "m_boss",
};

// 每层对应的页面背景
const FLOOR_BG = ["bg_stage1_px", "bg_stage2_px", "bg_stage3_px", "bg_stage4_px"];

// ==================== 内容数据 ====================
const IMG = n => `<figure class="stk"><img src="assets/img/${n}.jpg"></figure>`;
const IMGC = (n, c) => `<figure class="stk"><img src="assets/img/${n}.jpg"><figcaption class="cap">${c}</figcaption></figure>`;
const VIMG = (n, v, c) => `<figure class="stk vid" data-v="${encodeURIComponent(v)}"><img src="assets/img/${n}.jpg"><i class="play"></i><figcaption class="cap">${c}</figcaption></figure>`;

const CONTENT = {
  // ---- 门 → 任务 ----
  m1: { tag: "MISSION 1", ac: "#de6c86", title: "校园大型活动策划",
    html: `<p class="mlead">主导并落地 <b>10+ 场</b>校级大型活动全流程策划，涵盖<b>学术研讨、文体赛事、思政教育</b>三大类，累计覆盖师生 <b>1万+ 人次</b></p>
    <div class="mimgs">${IMGC("act_art", "金秋艺术节")}${IMGC("act_congress", "学生代表大会")}${IMGC("act_welcome", "迎新晚会")}${IMGC("act_party", "党日活动")}${IMGC("act_press", "五校记者节")}${IMGC("act_reading", "南门读书会")}</div>` },
  m2: { tag: "MISSION 2", ac: "#4e8cc8", title: "新闻采写：走进新闻现场",
    html: `<p class="mlead"><b>江西日报</b>实习期间，深入<b>春运一线、省工信厅新闻发布会</b>等现场，发布多篇新闻稿</p>
    <div class="mimgs">${IMG("news5")}${IMG("news3")}${IMG("news4")}${IMG("news1")}${IMG("news2")}</div>` },
  m3: { tag: "MISSION 3", ac: "#4e8cc8", title: "视频制作：主流媒体实战",
    html: `<p class="mlead"><b>中国日报</b>亚冬会视频 · <b>江西广电</b>国际传播栏目，从<b>选题策划</b>到<b>剪辑翻译</b>全流程 —— 点击可播放视频</p>
    <div class="mimgs">${VIMG("asian_mpc", "亚冬会主会场介绍.mp4", "主媒体中心")}${VIMG("asian_venue", "亚冬会场地介绍.mp4", "亚冬会会场")}${VIMG("asian_xu", "徐梦桃元宵祝福.mp4", "徐梦桃祝福")}${VIMG("bird1", "鄱阳湖候鸟第二期.mp4", "候鸟 第一期")}${VIMG("bird2", "鄱阳湖候鸟.mp4", "候鸟 第二期")}${VIMG("yangshi2", "跟着样式雷走读中国-2.mp4", "样式雷")}${VIMG("bank", "江西银行新年视频.mp4", "江西银行新年视频")}<figure class="stk vid" data-v="${encodeURIComponent("中国日报视频剪辑.mp4")}"><div class="vidph">视频剪辑</div><i class="play"></i><figcaption class="cap">中国日报视频剪辑</figcaption></figure></div>` },
  m4: { tag: "MISSION 4", ac: "#4e8cc8", title: "选题策划：跟踪新闻热点",
    html: `<p class="mlead"><b>瞭望周刊</b>每日要闻解读 · <b>中国日报/人民日报</b>选题策划 · 维护<b>国铁英文门户网站</b></p>
    <div class="mimgs">${IMG("liao_push")}${IMGC("liao_news", "要闻解读")}${IMGC("liao_stats", "阅读量统计")}${IMGC("china_art", "中国日报选题")}${IMGC("people", "人民日报选题")}${IMGC("china_list", "选题文档")}</div>` },
  i1: { tag: "ITEMS 1", ac: "#dc9c28", title: "品牌物料设计",
    html: `<p class="mlead"><b>多语种</b>物料设计，覆盖<b>赛事、活动、宣传</b></p>
    <div class="mimgs">${IMG("bag1")}${IMG("bag2")}${IMG("bag4")}${IMG("bag3")}${IMG("ppt1")}${IMG("ppt2")}${VIMG("tea","三下乡宣传片样片.mp4","茶叶宣传片")}${IMG("fest_board")}${IMG("fest_poster")}</div>` },
  i2: { tag: "ITEMS 2", ac: "#dc9c28", title: "海报与主视觉设计",
    html: `<p class="mlead">同一套视觉落到 <b>海报 · 横幅 · 手提袋 · 展板</b>，兼顾<b>信息传达</b>与<b>活动氛围</b></p>
    <div class="mimgs">${IMG("plan1")}${IMG("plan2")}${IMG("plan3")}${IMG("recruit")}${IMG("wel_poster")}${IMG("wel_banner")}</div>` },
  a1: { tag: "ACHIEVEMENT", ac: "#609e4e", title: "公众号「外院人」",
    html: `<p class="mlead">管理学院官方公众号：<b>选题、排版、日更</b> —— 累计点赞 <b>1w+</b> · 新增关注 <b>200+</b></p>
    <div class="mimgs">${IMG("acct1_c")}${IMG("acct2_c")}${IMG("acct3_c")}${IMG("acct4_c")}${IMG("acct5_c")}${IMG("acct6_c")}${IMG("acct7_c")}</div>` },
  bn: { tag: "BONUS", ac: "#609e4e", title: "隐藏关卡：创意表达",
    html: `<p class="mlead">在 <b>bilibili</b> 持续创作<b>视频剪辑二创</b>系列，探索更多创意表达形式；参与<b>国际传播案例</b>制作，把中国故事讲给世界听</p>
    <div class="mimgs">${VIMG("bili","b站二创录屏.mp4","bilibili 二创")}${VIMG("ohow_cover","国际传播案例视频.mp4","国际传播案例")}${IMGC("ohow_poster","视频海报 · 我设计")}</div>` },
  // ---- 怪物卡片（每层三只，位置从上到下依次对应 mons 列表）----
  fest_art: { tag: "SIDE QUEST", ac: "#de6c86", title: "金秋艺术节",
    html: `<p class="mlead">担任<b>统筹策划</b>，负责活动全流程推进与现场执行：合唱、舞蹈、情景剧、服饰<b>四场大赛</b>覆盖 <b>1000+ 人</b>，直播在线 <b>500+</b>，B 站播放量 <b>5w+</b></p>
    <div class="mimgs">${IMGC("act_art", "合唱大赛现场")}${IMGC("fest_chorus2", "金秋艺术节舞台")}</div>` },
  fest_press: { tag: "SIDE QUEST", ac: "#de6c86", title: "五校记者节",
    html: `<p class="mlead">担任<b>统筹策划</b>：五校联动 <b>200+ 人</b>，邀请<b>刘欣</b>等业界记者到场答疑，圆桌对谈「新闻幕后」</p>
    <div class="mimgs">${IMGC("act_press", "五校记者节合影")}${IMGC("fest_liu", "刘欣对谈")}${IMGC("fest_panel", "圆桌论坛")}</div>` },
  fest_misc: { tag: "SIDE QUEST", ac: "#de6c86", title: "更多大型活动",
    html: `<p class="mlead">还统筹执行过<b>迎新晚会、学生代表大会、党日活动、读书会</b>等校级活动，累计落地 <b>10+ 场</b></p>
    <div class="mimgs">${IMGC("act_welcome", "迎新晚会")}${IMGC("act_congress", "学代会")}${IMGC("act_party", "党日活动")}${IMGC("act_reading", "南门读书会")}</div>` },
  rail_spring: { tag: "SIDE QUEST", ac: "#4e8cc8", title: "春运一线 · 现场采写",
    html: `<p class="mlead">在<b>江西日报</b>担任<b>采写记者</b>：深入<b>春运一线</b>采访，参与<b>省工信厅新闻发布会</b>报道，稿件登上报纸版面</p>
    <div class="mimgs">${IMGC("news5", "江西日报版面")}${IMGC("news1", "春运报道")}</div>` },
  rail_intl: { tag: "SIDE QUEST", ac: "#4e8cc8", title: "国际传播实战",
    html: `<p class="mlead">在<b>鄱阳湖候鸟</b>栏目与<b>样式雷</b>节目中参与<b>选题策划、剪辑翻译</b>等国际传播工作 —— 点击可播放</p>
    <div class="mimgs">${VIMG("bird1", "鄱阳湖候鸟第二期.mp4", "候鸟 第一期")}${VIMG("yangshi2", "跟着样式雷走读中国-2.mp4", "样式雷")}${VIMG("bank", "江西银行新年视频.mp4", "江西银行")}</div>` },
  rail_asian: { tag: "SIDE QUEST", ac: "#4e8cc8", title: "亚冬会报道",
    html: `<p class="mlead">在<b>中国日报</b>参与<b>亚冬会</b>视频制作，从选题到成片全流程 —— 点击可播放</p>
    <div class="mimgs">${VIMG("asian_mpc", "亚冬会主会场介绍.mp4", "主媒体中心")}${VIMG("asian_venue", "亚冬会场地介绍.mp4", "亚冬会会场")}${VIMG("asian_xu", "徐梦桃元宵祝福.mp4", "徐梦桃祝福")}</div>` },
  dsn_bag: { tag: "SIDE QUEST", ac: "#dc9c28", title: "多语种物料设计",
    html: `<p class="mlead">担任<b>物料设计</b>：<b>多语种</b>手提袋、工作证等赛事物料，兼顾<b>实用</b>与<b>美观</b></p>
    <div class="mimgs">${IMG("bag1")}${IMG("bag2")}${IMG("bag4")}${IMG("bag3")}</div>` },
  dsn_visual: { tag: "SIDE QUEST", ac: "#dc9c28", title: "迎新主视觉",
    html: `<p class="mlead">担任<b>主视觉设计</b>：迎新晚会一套视觉延展到<b>海报 · 横幅 · 招募物料</b></p>
    <div class="mimgs">${IMGC("wel_poster", "迎新海报")}${IMGC("wel_banner", "主视觉横幅")}${IMGC("recruit", "招募物料")}</div>` },
  dsn_ppt: { tag: "SIDE QUEST", ac: "#dc9c28", title: "PPT 与展板设计",
    html: `<p class="mlead"><b>PPT 模板</b>与<b>文化节展板</b>设计，信息层级清晰、风格统一 —— 茶叶宣传片点击可播放</p>
    <div class="mimgs">${IMG("ppt1")}${IMG("ppt2")}${IMGC("fest_board", "文化节展板")}${IMGC("fest_poster", "文化节海报")}${VIMG("tea", "三下乡宣传片样片.mp4", "茶叶宣传片")}</div>` },
  acct_ops: { tag: "SIDE QUEST", ac: "#609e4e", title: "公众号运营幕后",
    html: `<p class="mlead">学院官方公众号<b>日更</b>维护：<b>选题会 → 排版 → 发布 → 复盘</b>全流程，累计点赞 <b>1w+</b></p>
    <div class="mimgs">${IMGC("acct2_c", "推文排版")}${IMGC("acct4_c", "选题策划")}${IMGC("acct7_c", "后台数据")}</div>` },
  bili_story: { tag: "SIDE QUEST", ac: "#609e4e", title: "B 站二创之路",
    html: `<p class="mlead">在 <b>bilibili</b> 持续创作<b>视频剪辑二创</b>系列 —— 点击播放录屏</p>
    <div class="mimgs">${VIMG("bili", "b站二创录屏.mp4", "bilibili 二创")}</div>` },
  intl_case: { tag: "SIDE QUEST", ac: "#609e4e", title: "国际传播案例",
    html: `<p class="mlead">参与制作<b>国际传播案例视频 ONE HOUR ONE WORLD</b>，<b>海报主视觉</b>也由我设计，把中国故事讲给世界听</p>
    <div class="mimgs">${VIMG("ohow_cover", "国际传播案例视频.mp4", "点击播放视频")}${IMGC("ohow_poster", "视频海报")}</div>` },
  clear: { tag: "GAME CLEAR", ac: "#b0385a", title: "感谢游玩！",
    html: `<p class="mlead" style="text-align:center;font-size:20px"><b>恭喜通关人生攻略解锁中！</b><br>期待与你<b>组队</b>，一起闯关！</p>
    <p style="text-align:center;margin-top:14px"><a class="chip" href="gallery.html">→ 图鉴模式（滚动版）</a></p>` },
};

// 门 → 内容 id
const DOOR_CONTENT = { "1F-Y": "m1", "2F-Y": "m2", "2F-B": "m3", "2F-R": "m4",
                       "3F-Y": "i1", "3F-B": "i2", "4F-Y": "a1", "4F-B": "bn" };

// ==================== 音频 ====================
const AU = { bgm: "assets/audio/bgm.mp3", pickup: "assets/audio/pickup.mp3",
             door: "assets/audio/door.mp3", fight: "assets/audio/fight.mp3",
             stair: "assets/audio/stair.mp3", talk: "assets/audio/talk.mp3",
             win: "assets/audio/win.mp3", bump: "assets/audio/bump.mp3" };
let bgm = null, actx = null;
function beep(f = 440, t = 0.08, type = "square", g = 0.06) {   // 兜底合成音效
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), ga = actx.createGain();
    o.type = type; o.frequency.value = f; ga.gain.value = g;
    o.connect(ga); ga.connect(actx.destination);
    o.start(); ga.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + t);
    o.stop(actx.currentTime + t + 0.02);
  } catch (e) {}
}
function sfx(name) {
  if (!AU[name]) return;
  const a = new Audio(AU[name]);
  a.onerror = () => {                        // 文件不存在 → 合成兜底
    const f = { pickup: 880, door: 330, fight: 220, stair: 660, talk: 550, win: 990, bump: 140 }[name] || 440;
    beep(f, name === "win" ? 0.4 : 0.09, name === "fight" ? "sawtooth" : "square");
  };
  a.play().catch(() => a.onerror());
}
function startBgm() {
  bgm = new Audio(AU.bgm); bgm.loop = true; bgm.volume = 0.5;
  bgm.play().catch(() => {                   // 没有 bgm.mp3 → 简单琶音循环
    beep(523, .15); setTimeout(() => beep(659, .15), 160);
    setTimeout(() => beep(784, .15), 320); setTimeout(() => beep(1046, .3), 480);
  });
}

// ==================== 状态 ====================
const P = { f: 0, x: 0, y: 0, hp: 200, mhp: 200, atk: 12, def: 8, gold: 0,
            keys: { y: 0, b: 0, r: 0 }, log: [] };
let grid = [];                                // 当前层地图（可变）
let modalOpen = false;

const $ = s => document.querySelector(s);
const board = $("#board");

// ==================== 渲染 ====================
function tileEl(ch, floorImg) {
  const d = document.createElement("div");
  d.className = "cell";
  d.style.backgroundImage = `url(assets/tiles/${floorImg}.png)`;
  if (TILE_IMG[ch]) d.innerHTML = `<img src="assets/tiles/${TILE_IMG[ch]}.png">`;
  return d;
}

function render() {
  const F = FLOORS[P.f];
  const ts = board.clientWidth / 11;                 // 自适应格子尺寸
  board.innerHTML = "";
  for (let r = 0; r < 11; r++) for (let c = 0; c < 11; c++) {
    const el = tileEl(grid[r][c], F.floor);
    el.style.left = c * ts + "px"; el.style.top = r * ts + "px";
    el.style.width = el.style.height = ts + "px";
    if (grid[r][c] === "N")
      el.innerHTML = `<img class="npcimg" src="assets/ai/ai_g_${F.npc}.png">`;
    board.appendChild(el);
  }
  // 玩家
  const pv = document.createElement("img");
  pv.id = "player"; pv.src = "assets/tiles/player.png";
  pv.style.width = ts * 36 / 64 + "px"; pv.style.height = ts + "px";
  pv.style.left = (P.x + 0.5) * ts - ts * 36 / 128 + "px"; pv.style.top = P.y * ts + "px";
  board.appendChild(pv);
  if (!P.movedFloor) {                       // 出生点提示箭头
    const ar = document.createElement("div");
    ar.className = "parrow";
    ar.style.left = P.x * ts + "px"; ar.style.top = (P.y - 0.9) * ts + "px";
    ar.style.width = ts + "px";
    board.appendChild(ar);
  }
  hud();
}

function hud() {
  $("#hpfill").style.width = Math.max(0, P.hp / P.mhp * 100) + "%";
  $("#hpnum").textContent = `${P.hp}/${P.mhp}`;
  $("#stat_atk").textContent = P.atk;
  $("#stat_def").textContent = P.def;
  $("#stat_gold").textContent = P.gold;
  $("#ky").textContent = P.keys.y; $("#kb").textContent = P.keys.b; $("#kr").textContent = P.keys.r;
  $("#floorname").textContent = FLOORS[P.f].name;
  $("#log").innerHTML = P.log.slice(-5).map(l => `<div>${l}</div>`).join("");
}

function log(s) { P.log.push(s); hud(); }

// ==================== 交互 ====================
function openModal(c) {
  const M = CONTENT[c]; if (!M) return;
  modalOpen = true;
  $("#mtag").textContent = M.tag;
  $("#mtag").style.setProperty("--ac", M.ac);
  $("#mtitle").textContent = M.title;
  $("#mbody").innerHTML = M.html;
  $("#mbody").style.setProperty("--ac", M.ac);
  $("#mbody").style.setProperty("--acd", M.ac);
  $("#modal").classList.add("on");
  const img = $("#mbody").querySelector(".mimgs");
  if (img) img.style.setProperty("--tape", M.ac + "66");
}
function closeModal() { modalOpen = false; $("#modal").classList.remove("on"); }
$("#mclose").onclick = closeModal;
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });

function bump(r, c) {
  const ch = grid[r][c], F = FLOORS[P.f];
  if (ch === "#") { sfx("bump"); return; }
  if ("ybr".includes(ch)) {
    P.keys[ch]++; grid[r][c] = "."; sfx("pickup");
    log(`拾取${{ y: "黄", b: "蓝", r: "红" }[ch]}钥匙`); move(r, c); return;
  }
  if (ch === "G") { P.atk += 4; grid[r][c] = "."; sfx("pickup"); log("攻击 +4"); move(r, c); return; }
  if (ch === "D") { P.def += 4; grid[r][c] = "."; sfx("pickup"); log("防御 +4"); move(r, c); return; }
  if (ch === "h") { P.hp = Math.min(P.mhp, P.hp + 80); grid[r][c] = "."; sfx("pickup"); log("HP +80"); move(r, c); return; }
  if (ch === "w") { P.atk += 8; grid[r][c] = "."; sfx("pickup"); log("获得宝剑 攻击+8"); move(r, c); return; }
  if (ch === "e") { P.def += 8; grid[r][c] = "."; sfx("pickup"); log("获得盾牌 防御+8"); move(r, c); return; }
  if (ch === "$") { P.gold += 50; grid[r][c] = "."; sfx("pickup"); log("金币 +50"); move(r, c); return; }
  if ("YBR".includes(ch)) {
    const k = ch.toLowerCase();
    if (P.keys[k] > 0) {
      P.keys[k]--; grid[r][c] = "."; sfx("door");
      const cid = DOOR_CONTENT[`${P.f + 1}F-${ch}`];
      log("开门！"); render(); openModal(cid); return;
    }
    sfx("bump"); log(`需要${{ Y: "黄", B: "蓝", R: "红" }[ch]}钥匙`); return;
  }
  if (ch === "N") { sfx("talk"); openModalNpc(F); return; }
  if ("1234".includes(ch)) { fight(ch, r, c); return; }
  if (ch === "S") {
    if (P.f < 3) { P.f++; loadFloor("P"); sfx("stair"); log(`登上 ${P.f + 1}F`); }
    else { openModal("clear"); sfx("win"); }
    return;
  }
  if (ch === "T") {
    if (P.f > 0) { P.f--; loadFloor("S"); sfx("stair"); log(`回到 ${P.f + 1}F`); }
    return;
  }
  move(r, c);
}

function move(r, c) { P.x = c; P.y = r; P.movedFloor = true; render(); }

function fight(ch, r, c) {
  const m = MT[ch];
  const rounds = Math.ceil(m.hp / Math.max(1, P.atk - m.def));
  const dmg = Math.max(0, m.atk - P.def) * (rounds - 1);
  if (P.hp <= dmg) { sfx("bump"); log(`${m.name}太强了，先提升属性吧`); return; }
  P.hp -= dmg; P.gold += m.gold; P.atk += 2; P.def += 1;
  grid[r][c] = "."; sfx("fight"); render(); move(r, c);
  log(`战胜${m.name}（-${dmg} HP，+${m.gold} 金币）`);
  if (ch === "4") sfx("win");
  const F = FLOORS[P.f];
  if (F.mons) {
    let mi = -1, k = 0;
    outer: for (let rr = 0; rr < 11; rr++) for (let cc = 0; cc < 11; cc++) {
      if ("123".includes(F.map[rr][cc])) { if (rr === r && cc === c) { mi = k; break outer; } k++; }
    }
    openModal(F.mons[mi] || m.card);
  } else openModal(m.card);
}

function openModalNpc(F) {
  modalOpen = true;
  $("#mtag").textContent = "GUIDE";
  $("#mtag").style.setProperty("--ac", "#b46a32");
  $("#mtitle").textContent = F.name;
  $("#mbody").innerHTML =
    `<div class="npctalk"><img src="assets/ai/ai_g_${F.npc}.png"><p class="mlead">${F.npcText.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p></div>`;
  $("#modal").classList.add("on");
}

function loadFloor(entry = "P") {
  grid = FLOORS[P.f].map.map(row => row.split(""));
  const pos = { P: null, S: null };
  for (let r = 0; r < 11; r++) for (let c = 0; c < 11; c++) {
    if (grid[r][c] === "P") { pos.P = [r, c]; grid[r][c] = "."; }
    if (grid[r][c] === "S") pos.S = [r, c];
  }
  if (entry === "S" && pos.S) {           // 下楼：出现在上楼楼梯旁
    const [r, c] = pos.S;
    for (const [dr, dc] of [[0, -1], [1, 0], [-1, 0], [0, 1]])
      if (grid[r + dr] && grid[r + dr][c + dc] === ".") { P.y = r + dr; P.x = c + dc; break; }
  } else { P.y = pos.P[0]; P.x = pos.P[1]; }
  P.movedFloor = false;
  document.body.style.backgroundImage = `url(assets/ai/${FLOOR_BG[P.f]}.png)`;
  render();
}

// ==================== 输入 ====================
const DIRS = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
               w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1] };
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!document.querySelector("#lightbox.on")) closeModal(); return; }
  if (!started || modalOpen) return;
  const dir = DIRS[e.key]; if (!dir) return;
  e.preventDefault();
  const r = P.y + dir[0], c = P.x + dir[1];
  if (r < 0 || r > 10 || c < 0 || c > 10) return;
  bump(r, c);
});
document.querySelectorAll("#dpad button").forEach(bt => {
  bt.addEventListener("click", () => {
    if (!started || modalOpen) return;
    const dir = DIRS[bt.dataset.k]; if (!dir) return;
    const r = P.y + dir[0], c = P.x + dir[1];
    if (r < 0 || r > 10 || c < 0 || c > 10) return;
    bump(r, c);
  });
});

// ==================== 启动 ====================
let started = false;
function start() {
  started = true;
  $("#title").classList.remove("on");
  $("#intro").classList.remove("on");
  $("#guide").classList.remove("on");
  startBgm();
  loadFloor();
  log("进入人生攻略解锁中！方向键 / WASD 移动");
}
$("#btn_start").onclick = () => { $("#title").classList.remove("on"); $("#intro").classList.add("on"); };
$("#btn_intro").onclick = () => { $("#intro").classList.remove("on"); $("#guide").classList.add("on"); };
$("#btn_go").onclick = start;
addEventListener("keydown", e => {
  if (!started && $("#guide").classList.contains("on") && (e.key === "Enter" || e.key === " ")) start();
});

// 截图调试：?tp=f,x,y 直接定位；?seq=UDLR 模拟移动；?open=内容id 直接弹窗
const qs = new URLSearchParams(location.search);
if (qs.get("tp") || qs.get("seq") || qs.get("open") || qs.get("guide") || qs.get("intro")) {
  addEventListener("load", () => {
    const tp = (qs.get("tp") || "0,5,5").split(",").map(Number);
    P.f = tp[0] || 0; P.x = tp[1] || 5; P.y = tp[2] || 5;
    P.keys = { y: 3, b: 3, r: 3 }; P.hp = 9999; P.mhp = 9999; P.atk = 99; P.def = 99;
    if (!qs.get("guide")) start();
    if (qs.get("tp")) { P.x = tp[1]; P.y = tp[2]; render(); }
    const seq = qs.get("seq");
    if (seq) {
      const dm = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
      let i = 0;
      const it = setInterval(() => {
        if (i >= seq.length) { clearInterval(it); return; }
        const d = dm[seq[i++]];
        if (d) bump(P.y + d[0], P.x + d[1]);
      }, 60);
    }
    if (qs.get("guide")) { $("#title").classList.remove("on"); $("#guide").classList.add("on"); }
    if (qs.get("intro")) { $("#title").classList.remove("on"); $("#intro").classList.add("on"); }
    const oc = qs.get("open");
    if (oc) setTimeout(() => oc === "npc" ? openModalNpc(FLOORS[P.f]) : openModal(oc), 400);
  });
}

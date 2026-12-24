// ============================================================
// DỮ LIỆU DỰ ÁN — sửa chữ, ảnh, màu ở đây là trang tự cập nhật.
//   Chữ có hai thứ tiếng: { en: "...", vi: "..." }  (chữ giống nhau thì ghi một chuỗi)
//   cat:     game | vr | film   (Games / VR Games / Animation)
//   lineup:  số thứ tự trong dàn panel ở cover (bỏ trống = không hiện ở cover)
//   cover:   banner của game trong Highlights, cỡ chuẩn 2048 x 1000 px (giống feature graphic Google Play)
//   highlight: số thứ tự trong mục Highlights (bỏ trống = không hiện)
//   Dự án đã có ở cover / Latest release / Highlights sẽ tự ẩn khỏi Featured Projects.
// ============================================================
const SPOTLIGHT_ID = "astra";

const PROJECTS = [
  {
    id: "xomcovua", title: "Xóm Cờ Vua", cat: "game", year: "2026", color: "#ff4d3d",
    lineup: 1, highlight: 2,
    tagline: { en: "Street chess, Vietnamese style", vi: "Cờ vua kiểu xóm" },
    label: { en: "Game · Web 3D", vi: "Game · Web 3D" },
    status: { en: "Playable", vi: "Chơi được" },
    panel: "assets/xomcovua/side-a.webp",
    cover: "assets/xomcovua/cover.webp",
    logo: "assets/xomcovua/logo.webp",
    screens: ["assets/xomcovua/screens/s01.jpg", "assets/xomcovua/screens/s02.jpg", "assets/xomcovua/screens/s03.jpg", "assets/xomcovua/screens/s04.jpg", "assets/xomcovua/screens/s05.jpg"],
    links: [{ type: "itch", url: "https://nghethiennhat.itch.io/xom-co-vua" }],
    desc: {
      en: "3D chess right in the browser. Every piece is a Vietnamese street character, and every capture plays out as a funny little skit between two of them. Send a link and your friend is in the match.",
      vi: "Cờ vua 3D chơi ngay trên trình duyệt. Mỗi quân cờ là một nhân vật đường phố Việt Nam, mỗi lần ăn quân là một màn hài ngắn giữa hai nhân vật. Gửi link là bạn bè vào đấu ngay.",
    },
    facts: { en: [["32", "character pieces"], ["Web", "+ Android"], ["1 link", "to challenge a friend"]],
             vi: [["32", "quân cờ nhân vật"], ["Web", "+ Android"], ["1 link", "là rủ bạn vào đấu"]] },
    role: { en: ["3D characters & rigging", "Capture skits", "UI", "Web & Android build"],
            vi: ["Nhân vật 3D & rig", "Hoạt cảnh ăn quân", "UI", "Bản web & Android"] },
    tools: ["Blender", "Three.js", "Android"],
    gallery: ["assets/xomcovua/cover.webp", "assets/xomcovua/side-a.webp", "assets/xomcovua/side-b.webp"],
  },
  {
    id: "astra", title: "Astra Library", cat: "vr", year: "2026", color: "#8b5cf6",
    lineup: 2,
    tagline: { en: "Collect all the books", vi: "Sưu tập mọi cuốn sách" },
    label: "VR Game · Meta Quest",
    status: { en: "Released", vi: "Đã phát hành" },
    panel: "assets/astra/shot-01.jpg",
    cover: "assets/astra/shot-05.jpg",
    hero: "assets/astra/cover.jpg",
    logo: "assets/astra/logo.webp",
    screens: ["assets/astra/shot-01.jpg", "assets/astra/shot-02.jpg", "assets/astra/shot-03.jpg", "assets/astra/shot-04.jpg", "assets/astra/shot-05.jpg"], wide: true,
    links: [{ type: "meta", url: "https://www.meta.com/experiences/astra-library/1373487095855531/" }],
    desc: {
      en: "A VR sorting game set in a magical library. Fill the shelves to wake the cabinets, learn new spells, then wield your wand to summon fire dragons, pull meteors from the sky and open teleport mirrors.",
      vi: "Game VR xếp sách trong một thư viện phép thuật. Lấp đầy kệ để đánh thức tủ sách, học phép mới, rồi vung đũa gọi rồng lửa, kéo thiên thạch từ trên trời xuống và mở gương dịch chuyển.",
    },
    role: { en: ["Game design", "3D art & animation", "Unity (Quest)", "Trailer & promo"],
            vi: ["Thiết kế game", "3D art & animation", "Unity (Quest)", "Trailer & quảng bá"] },
    tools: ["Unity", "Blender", "Meta Quest", "ElevenLabs"],
    gallery: [1, 2, 3, 4, 5].map((n) => `assets/astra/store/s0${n}.webp`), galleryOnly: true, // ảnh trên Meta Store
  },
  {
    id: "tidynook", title: "Tidy Nook", cat: "game", year: "2026", color: "#ff7eb0",
    lineup: 3, highlight: 1,
    release: { top: { en: "Out now", vi: "Đã ra mắt" }, date: { en: "24 Dec", vi: "24/12" } }, // nhãn nổi trên banner Highlights
    tagline: { en: "Cozy Sort Puzzle", vi: "Giải đố dọn phòng" },
    label: "Game · Google Play",
    status: { en: "Released", vi: "Đã phát hành" },
    panel: "assets/tidynook/living.jpg",
    cover: "assets/tidynook/banner-sweep.webp",
    coverAlt: "Tidy Nook: Cozy Sort Puzzle – a tabby cat sweeps clutter into boxes",
    hero: "assets/tidynook/cover.jpg",
    logo: "assets/tidynook/logo.webp",
    screens: ["assets/tidynook/screens/s01.jpg", "assets/tidynook/screens/s02.jpg", "assets/tidynook/screens/s03.jpg", "assets/tidynook/screens/s04.jpg", "assets/tidynook/screens/s05.jpg", "assets/tidynook/screens/s06.jpg", "assets/tidynook/screens/s07.jpg", "assets/tidynook/screens/s08.jpg"],
    video: "yt:ntm0G-etsl8",
    links: [{ type: "play", url: "https://play.google.com/store/apps/details?id=com.quamistudio.tidynook" }],
    desc: {
      en: "A relaxing tidy-up puzzle for mobile. Tap the clutter, sort every item into the right box and turn messy bedrooms, cafés, markets and beaches spotless, with a cozy kitten keeping you company. Out now on Google Play.",
      vi: "Game giải đố dọn phòng thư giãn trên điện thoại. Chạm vào đồ bừa bộn, xếp từng món vào đúng thùng, biến phòng ngủ, quán cà phê, khu chợ, bãi biển trở nên sạch tinh tươm, cùng chú mèo nhỏ đáng yêu. Đã có trên Google Play.",
    },
    facts: { en: [["12", "cozy places"], ["115", "levels"], ["1", "very cozy kitten"]],
             vi: [["12", "nơi để dọn"], ["115", "màn chơi"], ["1", "chú mèo đáng yêu"]] },
    role: { en: ["Game design", "Art & UI", "Level design", "Unity · publishing"],
            vi: ["Thiết kế game", "Art & UI", "Thiết kế màn chơi", "Unity · phát hành"] },
    tools: ["Unity 6", "Android", "Google Play", "ElevenLabs"],
    gallery: ["assets/tidynook/banner-sweep.webp", "assets/tidynook/cover.jpg", "assets/tidynook/tap-sort.jpg", "assets/tidynook/before-after.jpg", "assets/tidynook/places.jpg", "assets/tidynook/cozy-cat.jpg", "assets/tidynook/celebrate.jpg", "assets/tidynook/living.jpg", "assets/tidynook/cafe.jpg"],
  },
  {
    id: "treasure", title: "Treasure Sort", cat: "game", year: "2026", color: "#12a26b",
    lineup: 4, highlight: 3,
    tagline: { en: "Jewelry Puzzle", vi: "Giải đố trang sức" },
    label: { en: "Game · Mobile puzzle", vi: "Game · Giải đố mobile" },
    status: { en: "In testing", vi: "Đang thử nghiệm" },
    panel: "assets/treasure/loading.jpg",
    cover: "assets/treasure/banner.webp",
    coverAlt: "Treasure Sort: Jewelry Puzzle – jewels, a treasure chest and a game board on a phone",
    hero: "assets/treasure/banner.webp", heroBanner: true, // hiện nguyên banner, không chồng chữ
    logo: "assets/treasure/logo.webp",
    screens: ["assets/treasure/screens/s01.jpg", "assets/treasure/screens/s02.jpg", "assets/treasure/screens/s03.jpg", "assets/treasure/screens/s04.jpg", "assets/treasure/screens/s05.jpg", "assets/treasure/screens/s06.jpg", "assets/treasure/screens/s07.jpg", "assets/treasure/screens/s08.jpg"],
    desc: {
      en: "A match-three sorting puzzle set in a glamorous jewelry boutique. Slide rings, earrings and pearls onto the shelves: three of a kind and they vanish. Fill customer orders for bonus coins and time, across navy, rose and emerald themes.",
      vi: "Game giải đố xếp hàng trong một tiệm trang sức sang trọng. Đặt nhẫn, bông tai, ngọc trai lên kệ: đủ 3 món giống nhau thì biến mất. Hoàn thành đơn của khách để nhận thêm xu và thời gian, với 3 theme navy, hồng và lục bảo.",
    },
    facts: { en: [["3", "color themes"], ["12", "shelves per board"], ["Godot 4", "for Android"]],
             vi: [["3", "theme màu"], ["12", "kệ mỗi màn"], ["Godot 4", "cho Android"]] },
    role: { en: ["Game design", "UI / UX", "Characters & items", "Godot"],
            vi: ["Thiết kế game", "UI / UX", "Nhân vật & vật phẩm", "Godot"] },
    tools: ["Godot 4", "Android", "ElevenLabs"],
    gallery: [], // bộ sưu tập chỉ có ảnh chụp trong game (screens)
  },
  {
    id: "beatron", title: "Beatron", cat: "vr", year: "2026", color: "#22d3ee",
    tagline: { en: "Beat the rhythm. Punch the boss.", vi: "Đấm theo nhịp. Hạ gục trùm." },
    label: { en: "VR Game · Rhythm", vi: "Game VR · Nhịp điệu" },
    status: { en: "In development", vi: "Đang phát triển" },
    cover: "assets/beatron/rage.jpg",
    desc: {
      en: "A VR rhythm-combat game. Two high-tech fists punch and parry energy strikes to the beat, across stages like a railway desert, a dark land, a bamboo factory and the deep sea.",
      vi: "Game VR đối kháng theo nhịp nhạc. Hai nắm đấm công nghệ cao đấm và đỡ đòn năng lượng theo beat, qua các màn sa mạc đường ray, vùng đất tối, nhà máy tre và đáy biển.",
    },
    role: { en: ["Character & enemy concepts", "UI / HUD", "Level wireframes", "Unity"],
            vi: ["Concept nhân vật & quái", "UI / HUD", "Wireframe màn chơi", "Unity"] },
    tools: ["Unity", "Blender", "Meta Quest"],
    gallery: ["assets/beatron/home.jpg", "assets/beatron/rage.jpg", "assets/beatron/combo.jpg", "assets/beatron/characters.jpg", "assets/beatron/enemy.jpg", "assets/beatron/lobby.jpg"],
  },
  {
    id: "dungeon", title: "Dungeon Master VR", cat: "vr", year: "2026", color: "#ff9d1c",
    tagline: { en: "Build the dungeon. Feed the heart.", vi: "Xây hầm ngục. Nuôi trái tim." },
    label: "VR Game · Quest 3",
    status: "Prototype",
    cover: "assets/dungeon/surface.jpg",
    desc: {
      en: "A tabletop dungeon builder for Quest 3 with two layers: a surface of pine forest, streams and waterfalls, and beneath it a glowing dungeon built around a magical Heart. Every model, animation and sound is generated in code.",
      vi: "Game xây hầm ngục trên sa bàn cho Quest 3, gồm hai tầng: mặt đất có rừng thông, suối và thác, bên dưới là hầm ngục tỏa sáng quanh Trái tim ma thuật. Toàn bộ model, animation và âm thanh đều được sinh bằng code.",
    },
    role: { en: ["Art direction", "Procedural 3D", "Stylized shaders", "Unity 6 · URP"],
            vi: ["Art direction", "3D sinh bằng code", "Shader stylized", "Unity 6 · URP"] },
    tools: ["Unity 6", "URP", "OpenXR", "Blender"],
    gallery: ["assets/dungeon/surface.jpg", "assets/dungeon/dungeon.jpg", "assets/dungeon/mountain.jpg", "assets/dungeon/evolution.jpg"],
  },
  {
    id: "film", title: "Film Channel · EP1", cat: "film", year: "2026", color: "#2dd4bf",
    tagline: { en: "The outbreak is coming. Find shelter.", vi: "Đại dịch sắp tới. Tìm nơi trú ẩn." },
    label: { en: "Animation · Series", vi: "Hoạt hình · Series" },
    status: { en: "In production", vi: "Đang sản xuất" },
    cover: "assets/film/city.jpg",
    desc: {
      en: "A 3D animated series set in the days before a zombie outbreak. Episode 1 features 30+ environments (the city before and after the fall, markets, a villa, a warehouse), a full cast with expression sheets, and a 3D opening sequence.",
      vi: "Phim hoạt hình 3D về những ngày trước đại dịch zombie. Tập 1 có hơn 30 bối cảnh (thành phố trước và sau tận thế, chợ, biệt thự, nhà kho), dàn nhân vật đầy đủ biểu cảm và đoạn mở đầu dựng 3D.",
    },
    role: { en: ["Character design", "Environments", "Expressions", "3D opening"],
            vi: ["Thiết kế nhân vật", "Bối cảnh", "Biểu cảm", "Dựng đoạn mở đầu"] },
    tools: ["Blender", "AI voice"],
    gallery: ["assets/film/city.jpg", "assets/film/mountain.jpg", "assets/film/turnaround.jpg", "assets/film/oanh.webp", "assets/film/mai.jpg", "assets/film/shots.jpg"],
  },
  {
    id: "giamthi", title: "Giám Thị", cat: "game", year: "2026", color: "#ff5fa2",
    tagline: { en: "Catch the cheaters!", vi: "Bắt quay cóp!" },
    label: "Game · Unity 3D",
    status: "Prototype",
    cover: "assets/giamthi/face-01.jpg",
    desc: {
      en: "You're the exam proctor. Watch every student and catch the cheaters before time runs out. Students wear áo dài uniforms, and their faces react to everything they do.",
      vi: "Bạn là giám thị phòng thi. Quan sát từng thí sinh và bắt quả tang ai đang quay cóp trước khi hết giờ. Nhân vật mặc áo dài, gương mặt đổi biểu cảm theo từng hành động.",
    },
    role: { en: ["Characters & expressions", "Animation", "Unity"], vi: ["Nhân vật & biểu cảm", "Animation", "Unity"] },
    tools: ["Unity", "Blender", "AllIn13DShader"],
    gallery: ["assets/giamthi/face-01.jpg", "assets/giamthi/face-02.jpg", "assets/giamthi/face-03.jpg", "assets/giamthi/face-04.jpg"],
  },
  {
    id: "voice", title: "Voice Tower Defense", cat: "game", year: "2026", color: "#ffd23f",
    tagline: { en: "Your voice is your weapon.", vi: "Giọng nói là vũ khí." },
    label: { en: "Game · Web co-op", vi: "Game · Co-op trên web" },
    status: { en: "In development", vi: "Đang phát triển" },
    cover: null,
    desc: {
      en: "A co-op tower defense for 4 to 6 players with no skill buttons: to cast a spell, you shout it. Open the itch.io link, enter a room code and you're in.",
      vi: "Game thủ thành co-op cho 4 đến 6 người, không có nút kỹ năng: muốn ra phép thì phải hô to câu chú. Mở link itch.io, nhập mã phòng là vào chơi.",
    },
    role: { en: ["Game design", "3D web", "Voice recognition"], vi: ["Thiết kế game", "3D trên web", "Nhận diện giọng nói"] },
    tools: ["Three.js", "Vosk", "Node"],
    gallery: [],
  },
];

// ============================================================
// GÓC CẮT ẢNH — chỉnh phần ảnh được giữ lại khi khung cắt bớt.
//   "x% y%": 0% 0% = góc trên trái, 50% 50% = chính giữa, 100% 100% = góc dưới phải
// ============================================================
const FOCUS = {
  "assets/xomcovua/side-a.webp": "50% 30%",
  "assets/xomcovua/cover.webp": "50% 35%",
  "assets/astra/shot-01.jpg": "38% 50%",
  "assets/astra/shot-05.jpg": "62% 55%",
  "assets/astra/cover.jpg": "50% 40%",
  "assets/tidynook/living.jpg": "50% 55%",
  "assets/tidynook/cover.jpg": "50% 45%",
  "assets/treasure/loading.jpg": "50% 30%",
  "assets/beatron/rage.jpg": "50% 40%",
  "assets/dungeon/surface.jpg": "50% 45%",
  "assets/film/city.jpg": "42% 55%",
  "assets/giamthi/face-01.jpg": "50% 45%",
};
const focus = (src) => FOCUS[src] || "50% 50%";

// ============================================================
// NGÔN NGỮ
// ============================================================
// Lần đầu vào: máy để tiếng Việt thì hiện VN, còn lại hiện EN. Sau đó nhớ lựa chọn của khách.
let lang = localStorage.getItem("quami-lang") || ((navigator.language || "en").toLowerCase().startsWith("vi") ? "vi" : "en");
const T = (key) => (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? key;
const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Video: "yt:MÃ" = video YouTube, còn lại là đường dẫn file
const videoHtml = (v) => v.startsWith("yt:")
  ? `<iframe class="yt" src="https://www.youtube-nocookie.com/embed/${v.slice(3)}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
  : `<video src="${v}" controls autoplay playsinline></video>`;
const byId = (id) => PROJECTS.find((p) => p.id === id);
const catName = (c) => T("cat." + c);

// Dự án đã xuất hiện ở trên thì không lặp lại trong Featured Projects
const SHOWN_ABOVE = new Set([SPOTLIGHT_ID, ...PROJECTS.filter((p) => p.lineup || p.highlight).map((p) => p.id)]);
const FEATURED = PROJECTS.filter((p) => !SHOWN_ABOVE.has(p.id));
let currentFilter = "all";
let openId = null;

// ============================================================
// ÂM THANH (assets/audio/). Mặc định TẮT, bấm nút loa để bật.
// ============================================================
const Sound = (() => {
  const files = { bgm: "bgm.mp3", intro: "intro-slam.mp3", whoosh: "whoosh.mp3", hover: "hover.mp3", click: "click.mp3", open: "open.mp3" };
  const vol = { bgm: 0.32, intro: 0.8, whoosh: 0.5, hover: 0.22, click: 0.5, open: 0.55 };
  const el = {};
  let on = localStorage.getItem("quami-sound") === "on";
  for (const k in files) {
    el[k] = new Audio("assets/audio/" + files[k]);
    el[k].preload = "none";
    el[k].volume = vol[k];
  }
  el.bgm.loop = true;
  let lastHover = 0;
  function play(k) {
    if (!on || !el[k]) return;
    if (k === "hover") { const t = performance.now(); if (t - lastHover < 90) return; lastHover = t; }
    const a = el[k].cloneNode(); a.volume = vol[k];
    a.play().catch(() => {});
  }
  function fadeBgm(to, ms = 900) {
    const a = el.bgm, from = to > 0 ? 0 : a.volume, t0 = performance.now();
    if (to > 0) { a.volume = 0; a.play().catch(() => {}); }
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.min(1, Math.max(0, from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step); else if (to === 0) a.pause();
    };
    requestAnimationFrame(step);
  }
  function label() { $(".sound-txt").textContent = T(on ? "sound.on" : "sound.off"); }
  function set(v) {
    on = v; localStorage.setItem("quami-sound", on ? "on" : "off");
    document.body.classList.toggle("sound-on", on);
    label();
    fadeBgm(on ? vol.bgm : 0);
    if (on) play("click");
  }
  document.body.classList.toggle("sound-on", on);
  fetch("assets/audio/" + files.bgm, { method: "HEAD" })
    .then((r) => { if (!r.ok) throw 0; })
    .catch(() => { on = false; document.body.classList.remove("sound-on"); document.body.classList.add("no-audio"); });
  return { play, set, label, get on() { return on; } };
})();

// ============================================================
// DỰNG CÁC PHẦN CỦA TRANG
// ============================================================
// Các logo có tỉ lệ khác nhau (dài / vuông). Tính chiều rộng sao cho
// diện tích hiển thị bằng nhau, nhờ vậy logo nào nhìn cũng "to" như nhau.
function fitLogo(img) {
  const ar = img.naturalWidth / img.naturalHeight || 1.6;
  img.style.setProperty("--lw", Math.round(Math.sqrt(LOGO_AREA * ar)));
}
const LOGO_AREA = 64300; // = 21000 x 1.75 x 1.75 (to hơn 1,75 lần) // tăng/giảm số này để logo to/nhỏ hơn

function renderLineup() {
  const list = PROJECTS.filter((p) => p.lineup).sort((a, b) => a.lineup - b.lineup);
  $("#lineupPanels").innerHTML = list.map((p, i) => {
    const img = p.panel || p.cover;
    return `
    <button class="panel" style="--c:${p.color}; --i:${i}" data-open="${p.id}" aria-label="${esc(p.title)}">
      <span class="panel-img" style="background-image:url('${img}'); background-position:${focus(img)}"></span>
      <span class="panel-tri"></span>
      <span class="panel-shine"></span>
      ${p.logo ? `<img class="panel-logo" src="${p.logo}" alt="" onload="fitLogo(this)">` : ""}
      <span class="panel-label">
        <small><i></i>${esc(L(p.label))}</small>
        <strong>${esc(p.title)}</strong>
        <em>${esc(L(p.tagline))}</em>
      </span>
      <span class="panel-no">0${i + 1}</span>
    </button>`;
  }).join("");
}

function renderTicker() {
  const items = PROJECTS.map((p) => `<span>${esc(p.title)}</span><svg><use href="#star"/></svg>`).join("");
  $("#ticker").innerHTML = `<div>${items}${items}</div><div>${items}${items}</div>`;
}

function renderFloaters() {
  const colors = ["var(--brand)", "var(--red)", "#8b5cf6", "#22d3ee", "#fff"];
  let html = "";
  for (let i = 0; i < 16; i++) {
    const size = 14 + Math.random() * 46;
    html += `<i style="left:${Math.random() * 100}%; top:${Math.random() * 100}%; width:${size}px; height:${size}px;
      background:${colors[i % colors.length]}; --depth:${(0.2 + Math.random()).toFixed(2)};
      --rot:${Math.floor(Math.random() * 360)}deg; --dur:${(6 + Math.random() * 8).toFixed(1)}s; --delay:-${(Math.random() * 8).toFixed(1)}s;
      opacity:${(0.25 + Math.random() * 0.6).toFixed(2)}"></i>`;
  }
  $("#floaters").innerHTML = html;
}

// Mục Highlights: mỗi dự án một hàng lớn, ảnh trái/phải xen kẽ
function renderHighlights() {
  const list = PROJECTS.filter((p) => p.highlight).sort((a, b) => a.highlight - b.highlight);
  $("#hlList").innerHTML = list.map((p, i) => {
    const facts = L(p.facts) || [];
    return `
    <article class="hl" style="--c:${p.color}">
      <div class="hl-media" data-reveal="${i % 2 ? "right" : "left"}">
        <span class="hl-num">0${i + 1}</span>
        <button class="hl-main" data-open="${p.id}" aria-label="${esc(p.title)}">
          <img src="${p.cover}" alt="${esc(p.coverAlt || p.title)}" loading="lazy" style="object-position:${focus(p.cover)}">
        </button>
        ${p.release ? `<div class="rel-burst"><span><small>${esc(L(p.release.top))}</small>${esc(L(p.release.date))}</span></div>` : ""}
      </div>
      <div class="hl-text">
        <span class="stamp" style="background:${p.color}" data-reveal="up">${esc(L(p.label))}</span>
        <h3 data-reveal="up" style="--d:1">${esc(p.title)}</h3>
        <p class="hl-tag" data-reveal="up" style="--d:2">${esc(L(p.tagline))}</p>
        <p class="hl-desc" data-reveal="up" style="--d:3">${esc(L(p.desc))}</p>
        ${facts.length ? `<ul class="hl-facts" data-reveal="up" style="--d:4">${facts.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>` : ""}
        <div class="hl-actions" data-reveal="up" style="--d:5">
          <button class="btn btn-brand" data-open="${p.id}">${T("ui.view")} <svg><use href="#arrow"/></svg></button>
          ${p.video ? `<button class="btn btn-ghost" data-video="${p.video}"><svg><use href="#play"/></svg> ${T("ui.video")}</button>` : ""}
          ${linkButtons(p, "btn-ghost")}
        </div>
      </div>
      ${shotsStrip(p)}
    </article>`;
  }).join("");
  $$("#hlList [data-reveal]").forEach((el) => io.observe(el));
  const spot = PROJECTS.find((p) => p.id === SPOTLIGHT_ID);
  $("#spotShots").innerHTML = shotsStrip(spot);
  $$("#spotShots [data-reveal]").forEach((el) => io.observe(el));
  initShots();
}

// ---------- Dải slide ảnh trong game ----------
function shotsStrip(p) {
  if (!p || !p.screens || !p.screens.length) return "";
  return `
  <div class="shots ${p.wide ? "is-wide" : "is-phone"}" style="--c:${p.color}" data-reveal="up">
    <div class="shots-head">
      <span class="shots-title">${T("ui.screens")} <i>${p.screens.length}</i></span>
      <div class="shots-nav">
        <button class="shots-btn" data-shot="-1" aria-label="Prev"><svg style="rotate:180deg"><use href="#arrow"/></svg></button>
        <button class="shots-btn" data-shot="1" aria-label="Next"><svg><use href="#arrow"/></svg></button>
      </div>
    </div>
    <div class="shots-track">
      ${[0, 1].map((copy) => p.screens.map((src, i) => `<button class="shot${copy ? " clone" : ""}" data-img="${src}" data-set="shots:${p.id}" style="--k:${copy ? 0 : i}"${copy ? ' aria-hidden="true" tabindex="-1"' : ""}><img src="${src}" alt="${esc(p.title)} ${i + 1}" loading="lazy" draggable="false"></button>`).join("")).join("")}
    </div>
    <div class="shots-bar"><span></span></div>
  </div>`;
}

// Nút trái/phải, kéo bằng chuột, tự trượt khi đang nhìn thấy
function initShots() {
  $$(".shots").forEach((box) => {
    if (box.dataset.ready) return;
    box.dataset.ready = 1;
    const track = $(".shots-track", box);
    const bar = $(".shots-bar span", box);
    // Dải ảnh được nhân đôi (bản sao nằm sau). Cuộn hết bản gốc thì nhảy về đầu
    // mà mắt không thấy, nên dải trôi liên tục không bao giờ hết.
    const half = () => { const c = $(".shot.clone", track), f = $(".shot", track); return c && f ? c.offsetLeft - f.offsetLeft : 0; };
    const step = () => { const s = $(".shot", track); return s ? s.offsetWidth + 18 : 300; };
    let pos = 0, hold = 0;                       // pos: vị trí cuộn (số lẻ cho mượt)
    const wrap = () => { const H = half(); if (!H) return; if (pos >= H) pos -= H; if (pos < 0) pos += H; track.scrollLeft = pos; };
    const go = (dir) => {
      hold = performance.now() + 2500;           // dừng tự cuộn 2,5 giây sau khi bấm nút
      pos = track.scrollLeft;
      if (dir < 0 && pos < step()) { pos += half(); track.scrollLeft = pos; }
      if (dir > 0 && pos + step() > half()) { pos -= half(); track.scrollLeft = pos; }
      track.scrollBy({ left: dir * step(), behavior: "smooth" });
    };
    $$("[data-shot]", box).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); go(+b.dataset.shot); }));
    const upd = () => {
      const H = half() || 1;
      const vis = Math.min(1, track.clientWidth / H);
      bar.style.width = vis * 100 + "%";
      bar.style.left = ((track.scrollLeft % H) / H) * (1 - vis) * 100 + "%";
    };
    track.addEventListener("scroll", () => {
      if (Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft; // người dùng tự cuộn
      upd();
    }, { passive: true });
    addEventListener("resize", upd); setTimeout(upd, 300);
    // kéo bằng chuột (trên máy tính)
    let down = null, moved = false;
    track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = { x: e.clientX, l: track.scrollLeft }; moved = false; });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - down.x; if (!moved && Math.abs(dx) < 6) return; moved = true; track.classList.add("drag"); pos = down.l - dx; wrap(); });
    addEventListener("pointerup", () => { if (!down) return; down = null; hold = performance.now() + 1500; track.classList.remove("drag"); });
    track.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    track.addEventListener("touchstart", () => (hold = performance.now() + 3000), { passive: true });
    // tự cuộn liên tục khi khối đang hiện trên màn hình; dừng khi rê chuột vào ảnh
    let hover = false, seen = false, last = 0;
    track.addEventListener("pointerenter", () => (hover = true));
    track.addEventListener("pointerleave", () => (hover = false));
    new IntersectionObserver(([en]) => (seen = en.isIntersecting), { threshold: 0.2 }).observe(box);
    const SPEED = 45; // pixel mỗi giây
    const tick = (now) => {
      const dt = Math.min(64, now - (last || now)); last = now;
      if (seen && !hover && !down && now > hold && !document.hidden && !$("#modal").open && !$("#viewer").open) {
        pos += (SPEED * dt) / 1000;
        wrap();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// ---------- Xem ảnh lớn (bấm vào ảnh) ----------
// Có nút trước/sau, phím mũi tên ←/→, bấm vào ảnh để phóng to xem chi tiết.
let lb = { list: [], i: 0 };
function imgSet(key) {
  if (!key) return null;
  const [kind, id] = key.split(":");
  const p = byId(id);
  if (!p) return null;
  return kind === "shots" ? p.screens : allImgs(p);
}
function openImage(src, setKey) {
  const list = imgSet(setKey) || [src];
  lb = { list, i: Math.max(0, list.indexOf(src)) };
  openViewer(`
    <div class="lb">
      <img class="lb-img" alt="">
      ${list.length > 1 ? `
        <button class="lb-btn lb-prev" data-lb="-1" aria-label="Prev"><svg style="rotate:180deg"><use href="#arrow"/></svg></button>
        <button class="lb-btn lb-next" data-lb="1" aria-label="Next"><svg><use href="#arrow"/></svg></button>
        <span class="lb-count"></span>` : ""}
    </div>`);
  showLb();
}
function showLb() {
  const img = $("#viewer .lb-img");
  if (!img) return;
  img.src = lb.list[lb.i];
  const c = $("#viewer .lb-count");
  if (c) c.textContent = `${lb.i + 1} / ${lb.list.length}`;
}
function stepLb(d) {
  lb.i = (lb.i + d + lb.list.length) % lb.list.length;
  Sound.play("hover");
  showLb();
}

function renderGrid() {
  const list = FEATURED.filter((p) => currentFilter === "all" || p.cat === currentFilter);
  $("#grid").innerHTML = list.length ? list.map((p, i) => `
    <article class="card paper" style="--c:${p.color}; --d:${i % 4}" data-open="${p.id}" tabindex="0" data-reveal="card">
      <div class="card-top"><span class="pill">${esc(L(p.status))}</span><svg class="ico"><use href="#crown"/></svg></div>
      <div class="card-img ${p.cover ? "" : "card-type"}">
        ${p.cover ? `<img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" style="object-position:${focus(p.cover)}">`
                  : `<div class="wave">${"<i></i>".repeat(18)}</div><b>"FIREBALL!"</b>`}
        ${p.video ? `<span class="has-video"><svg><use href="#play"/></svg> Video</span>` : ""}
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="card-tag">${esc(L(p.tagline))}</p>
      <div class="card-meta"><span>${catName(p.cat)}</span><span>${p.year}</span></div>
      <span class="btn btn-brand btn-block">${T("ui.view")} <svg><use href="#arrow"/></svg></span>
    </article>`).join("") : `<p class="empty">${T("pj.empty")}</p>`;
  $$("#grid [data-reveal]").forEach((el) => io.observe(el));
}

const allImgs = (p) => (p.galleryOnly ? p.gallery : [...new Set([...p.gallery, ...(p.screens || [])])]);

// Nút link phát hành (itch.io, Meta Store...)
function linkButtons(p, cls) {
  return (p.links || []).map((l) => `<a class="btn ${cls} btn-wave" href="${l.url}" target="_blank" rel="noopener">${T("link." + l.type)} <svg><use href="#arrow"/></svg></a>`).join("");
}

// ---------- Chi tiết dự án ----------
function openProject(id, sound = true) {
  const p = byId(id);
  if (!p) return;
  openId = id;
  const hero = p.hero || p.gallery[0] || null;
  $("#modalBody").innerHTML = `
    <div class="m-hero${p.heroBanner ? " is-banner" : ""}" style="--c:${p.color}">
      ${hero ? `<img src="${hero}" alt="" style="object-position:${focus(hero)}">` : `<div class="m-hero-type">"${esc(L(p.tagline))}"</div>`}
      <div class="m-hero-text">
        <span class="stamp" style="background:${p.color}">${esc(L(p.label))}</span>
        <h2>${esc(p.title)}</h2>
        <p>${esc(L(p.tagline))}</p>
      </div>
    </div>
    <div class="m-grid">
      <div>
        <p class="m-desc">${esc(L(p.desc))}</p>
        <div class="m-actions">
          ${p.video ? `<button class="btn btn-brand" data-video="${p.video}"><svg><use href="#play"/></svg> ${T("ui.video")}</button>` : ""}
          ${linkButtons(p, "btn-dark")}
        </div>
      </div>
      <aside class="m-side">
        <dl>
          <dt>${T("ui.category")}</dt><dd>${catName(p.cat)}</dd>
          <dt>${T("ui.year")}</dt><dd>${p.year}</dd>
          <dt>${T("ui.status")}</dt><dd>${esc(L(p.status))}</dd>
          <dt>${T("ui.role")}</dt><dd>${L(p.role).map(esc).join("<br>")}</dd>
          <dt>${T("ui.tools")}</dt><dd>${p.tools.map((t) => `<span class="pill">${esc(t)}</span>`).join(" ")}</dd>
        </dl>
      </aside>
    </div>
    ${allImgs(p).length ? `<h4 class="m-gal-title">${T("ui.gallery")}</h4>
      <div class="m-gallery">${allImgs(p).map((g, i) => `<button data-img="${g}" data-set="gal:${p.id}" style="--d:${i}"><img src="${g}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    <div class="m-nav">${navButtons(p.id)}</div>`;
  const m = $("#modal");
  if (!m.open) m.showModal();
  m.scrollTop = 0;
  if (sound) Sound.play("open");
}

function navButtons(id) {
  const i = PROJECTS.findIndex((p) => p.id === id);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return `<button class="btn btn-ghost-dark" data-open="${prev.id}">← ${esc(prev.title)}</button>
          <button class="btn btn-dark" data-open="${next.id}">${esc(next.title)} →</button>`;
}

function openViewer(html) {
  $("#viewerBody").innerHTML = html;
  $("#viewer").showModal();
}

// ============================================================
// CHỮ TĨNH THEO NGÔN NGỮ
// ============================================================
function splitEl(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.innerHTML = [...text].map((ch, i) =>
    ch === " " ? " " : `<span class="ch" style="--k:${i}" aria-hidden="true">${esc(ch)}</span>`).join("");
  if (!el.closest(".hero") && !el.dataset.reveal) el.dataset.reveal = "chars";
}

function applyLang(first = false) {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    el.textContent = T(el.dataset.i18n);
    if (el.hasAttribute("data-split")) splitEl(el);
  });
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = T(el.dataset.i18nHtml)));
  $$("[data-i18n-title]").forEach((el) => { el.title = T(el.dataset.i18nTitle); el.setAttribute("aria-label", el.title); });
  $$("[data-lang]").forEach((b) => b.classList.toggle("is-on", b.dataset.lang === lang));
  Sound.label();
  renderLineup();
  renderHighlights();
  renderGrid();
  $("#aboutSkills").innerHTML = T("ab.skillList").split("|").map((s) => `<span>${esc(s)}</span>`).join("");
  if (!first) {
    // giữ trạng thái đã hiện của các khối vừa dựng lại
    $$("#hlList [data-reveal], #spotShots [data-reveal], #grid [data-reveal]").forEach((el) => el.classList.add("in"));
    $$(".panel").forEach((p) => (p.style.animation = "none", p.style.opacity = 1));
    if ($("#modal").open && openId) openProject(openId, false);
    onScroll();
  }
}

function setLang(l) {
  if (l === lang) return;
  lang = l;
  localStorage.setItem("quami-lang", lang);
  Sound.play("click");
  applyLang();
}

// ============================================================
// SỰ KIỆN
// ============================================================
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open],[data-video],[data-img],[data-lb],[data-close],[data-filter],[data-jump],[data-sound],[data-lang]");
  if (!t) {
    if (e.target.tagName === "DIALOG") closeDialog(e.target);
    return;
  }
  if (t.dataset.lang) return setLang(t.dataset.lang);
  if (t.dataset.sound !== undefined) return Sound.set(!Sound.on);
  if (t.dataset.open) openProject(t.dataset.open);
  else if (t.dataset.video) { Sound.play("click"); openViewer(videoHtml(t.dataset.video)); }
  else if (t.dataset.img) { Sound.play("click"); openImage(t.dataset.img, t.dataset.set); }
  else if (t.dataset.lb) stepLb(+t.dataset.lb);
  else if (t.dataset.close !== undefined) closeDialog(t.closest("dialog"));
  else if (t.dataset.filter) setFilter(t.dataset.filter);
  else if (t.dataset.jump) setFilter(t.dataset.jump);
});

document.addEventListener("pointerover", (e) => {
  const t = e.target.closest(".panel, .card, .btn, .chip, .make-card, .nav-links a, .hl-main, .shot, .shots-btn, .lang button");
  if (t && !t.contains(e.relatedTarget)) Sound.play("hover");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches(".card")) openProject(e.target.dataset.open);
  if ($("#viewer").open && $("#viewer .lb") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) stepLb(e.key === "ArrowRight" ? 1 : -1);
});

function closeDialog(d) {
  if (!d) return;
  d.querySelectorAll("video").forEach((v) => v.pause());
  d.close();
}
$("#viewer").addEventListener("close", () => ($("#viewerBody").innerHTML = ""));
$("#modal").addEventListener("close", () => (openId = null));

function setFilter(f) {
  currentFilter = f;
  $$("#filters .chip").forEach((c) => c.classList.toggle("is-on", c.dataset.filter === f));
  Sound.play("whoosh");
  renderGrid();
}

// ============================================================
// ANIMATION KHI CUỘN
// ============================================================
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  if (en.target.matches(".spotlight, .sec-head h2 [data-split], .make-card, .hl-media")) Sound.play("whoosh");
  $$("[data-count]", en.target).concat(en.target.matches("[data-count]") ? [en.target] : []).forEach(countUp);
  io.unobserve(en.target);
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const to = +el.dataset.count, t0 = performance.now(), ms = 1200;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function onScroll() {
  const h = document.documentElement;
  const y = h.scrollTop;
  $("#progress").style.transform = `scaleX(${y / (h.scrollHeight - h.clientHeight || 1)})`;
  document.body.classList.toggle("scrolled", y > 40);
  document.body.classList.toggle("show-top", y > innerHeight * 0.8);
  $("#toTop").style.setProperty("--p", (y / (h.scrollHeight - h.clientHeight || 1)).toFixed(3));
  if (reduced) return;
  const vh = innerHeight;
  $$("[data-speed]").forEach((el) => {
    if (el.closest(".hero")) { el.style.setProperty("--py", `${(y * +el.dataset.speed).toFixed(1)}px`); return; }
    const r = el.getBoundingClientRect();
    const center = r.top + r.height / 2 - vh / 2;
    el.style.setProperty("--py", `${(-center * +el.dataset.speed).toFixed(1)}px`);
  });
  $$(".panel").forEach((p, i) => p.style.setProperty("--sy", `${(y * (0.04 + (i % 2) * 0.07)).toFixed(1)}px`));
  $(".hero").style.setProperty("--hy", y.toFixed(0));
}
let ticking = false;
addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }
}, { passive: true });
addEventListener("resize", onScroll);

$(".hero").addEventListener("pointermove", (e) => {
  if (reduced) return;
  $(".hero").style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
  $(".hero").style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
});

// ============================================================
// INTRO
// ============================================================
function runIntro() {
  const intro = $("#intro");
  const done = () => {
    if (document.body.classList.contains("is-ready")) return;
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    setTimeout(() => Sound.play("intro"), 250);
    $$(".hero [data-count]").forEach((el) => setTimeout(() => countUp(el), 1400));
    setTimeout(() => intro.remove(), 1400);
  };
  if (reduced || sessionStorage.getItem("quami-intro")) { intro.classList.add("skip"); done(); return; }
  sessionStorage.setItem("quami-intro", 1);
  intro.addEventListener("click", done);
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() =>
    requestAnimationFrame(() => { intro.classList.add("go"); setTimeout(done, 2000); }));
}

// ---------- Khởi động ----------
$$("[data-split]:not([data-i18n])").forEach(splitEl);
applyLang(true);

// ---------- Trang ẩn "Về tôi" (#about) ----------
// Không nằm trong trang chính: chỉ hiện khi địa chỉ có #about (bấm từ menu).
function route() {
  const on = location.hash === "#about";
  const was = document.body.classList.contains("on-about");
  document.body.classList.toggle("on-about", on);
  $$(".nav-links a").forEach((a) => a.classList.toggle("is-on", on && a.hash === "#about"));
  if (on && !was) { scrollTo({ top: 0, behavior: "instant" }); $$("#about [data-reveal]").forEach((el) => el.classList.remove("in")); requestAnimationFrame(() => $$("#about [data-reveal]").forEach((el) => el.classList.add("in"))); Sound.play("open"); }
  if (!on && was) {
    const t = location.hash && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    requestAnimationFrame(() => (t && t.id !== "top" ? t.scrollIntoView({ behavior: "instant" }) : scrollTo({ top: 0, behavior: "instant" })));
    onScroll();
  }
}
addEventListener("hashchange", route);

// Nút cuộn lên đầu trang
$("#toTop").addEventListener("click", () => {
  Sound.play("whoosh");
  scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
});
route();
renderTicker();
renderFloaters();
$$("[data-reveal]").forEach((el) => io.observe(el));
onScroll();
runIntro();

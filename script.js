const CONNECT_BASE = "https://G1Joshi.github.io/Connect/";

// 61 best verified third-party profiles across 6 categories
const ALL_CONNECT_LINKS = [
  // code (9)
  { title: "GitHub", slug: "github", icon: "fa-brands fa-github", group: "code" },
  { title: "GitLab", slug: "gitlab", icon: "fa-brands fa-gitlab", group: "code" },
  { title: "StackOverflow", slug: "stackoverflow", icon: "fa-brands fa-stack-overflow", group: "code" },
  { title: "CodePen", slug: "codepen", icon: "fa-brands fa-codepen", group: "code" },
  { title: "WakaTime", slug: "wakatime", icon: "fa-solid fa-clock", group: "code" },
  { title: "roadmap.sh", slug: "roadmap", icon: "fa-solid fa-map", group: "code" },
  { title: "MS Learn", slug: "microsoft-learn", icon: "fa-brands fa-microsoft", group: "code" },
  { title: "Google Dev", slug: "google-developer", icon: "fa-brands fa-google", group: "code" },
  { title: "Flutter Pro", slug: "flutterpro", icon: "fa-solid fa-mobile-screen-button", group: "code" },

  // practice (12)
  { title: "LeetCode", slug: "leetcode", icon: "fa-solid fa-code", group: "practice" },
  { title: "Codeforces", slug: "codeforces", icon: "fa-solid fa-chart-simple", group: "practice" },
  { title: "CodeChef", slug: "codechef", icon: "fa-solid fa-utensils", group: "practice" },
  { title: "AtCoder", slug: "atcoder", icon: "fa-solid fa-ranking-star", group: "practice" },
  { title: "HackerRank", slug: "hackerrank", icon: "fa-brands fa-hackerrank", group: "practice" },
  { title: "HackerEarth", slug: "hackerearth", icon: "fa-solid fa-earth-americas", group: "practice" },
  { title: "GeeksforGeeks", slug: "geeksforgeeks", icon: "fa-solid fa-laptop-code", group: "practice" },
  { title: "Codewars", slug: "codewars", icon: "fa-solid fa-fire", group: "practice" },
  { title: "Codecademy", slug: "codecademy", icon: "fa-solid fa-terminal", group: "practice" },
  { title: "Exercism", slug: "exercism", icon: "fa-solid fa-dumbbell", group: "practice" },
  { title: "CLIST", slug: "clist", icon: "fa-solid fa-list-ol", group: "practice" },
  { title: "Kaggle", slug: "kaggle", icon: "fa-brands fa-kaggle", group: "practice" },

  // apps (11)
  { title: "Pub.dev", slug: "pub.dev", icon: "fa-solid fa-cubes", group: "apps" },
  { title: "Google Play", slug: "google-play", icon: "fa-brands fa-google-play", group: "apps" },
  { title: "Hugging Face", slug: "huggingface", icon: "fa-solid fa-robot", group: "apps" },
  { title: "itch.io", slug: "itch.io", icon: "fa-brands fa-itch-io", group: "apps" },
  { title: "Devpost", slug: "devpost", icon: "fa-solid fa-rocket", group: "apps" },
  { title: "Devfolio", slug: "devfolio", icon: "fa-solid fa-layer-group", group: "apps" },
  { title: "Peerlist", slug: "peerlist", icon: "fa-solid fa-user-check", group: "apps" },
  { title: "Holopin", slug: "holopin", icon: "fa-solid fa-award", group: "apps" },
  { title: "Open Collective", slug: "opencollective", icon: "fa-solid fa-hand-holding-heart", group: "apps" },
  { title: "Gumroad", slug: "gumroad", icon: "fa-solid fa-bag-shopping", group: "apps" },
  { title: "Hacker News", slug: "hackernews", icon: "fa-brands fa-hacker-news", group: "apps" },

  // writing (10)
  { title: "Medium", slug: "medium", icon: "fa-brands fa-medium", group: "writing" },
  { title: "Dev.to", slug: "dev.to", icon: "fa-brands fa-dev", group: "writing" },
  { title: "Hashnode", slug: "hashnode", icon: "fa-brands fa-hashnode", group: "writing" },
  { title: "daily.dev", slug: "daily.dev", icon: "fa-solid fa-newspaper", group: "writing" },
  { title: "Substack", slug: "substack", icon: "fa-solid fa-bookmark", group: "writing" },
  { title: "WordPress", slug: "wordpress", icon: "fa-brands fa-wordpress", group: "writing" },
  { title: "Blogger", slug: "blogger", icon: "fa-brands fa-blogger", group: "writing" },
  { title: "GitBook", slug: "gitbook", icon: "fa-solid fa-book-open", group: "writing" },
  { title: "Quora", slug: "quora", icon: "fa-brands fa-quora", group: "writing" },
  { title: "Reddit", slug: "reddit", icon: "fa-brands fa-reddit-alien", group: "writing" },

  // social (9)
  { title: "YouTube", slug: "youtube", icon: "fa-brands fa-youtube", group: "social" },
  { title: "Twitch", slug: "twitch", icon: "fa-brands fa-twitch", group: "social" },
  { title: "LinkedIn", slug: "linkedin", icon: "fa-brands fa-linkedin-in", group: "social" },
  { title: "Wellfound", slug: "wellfound", icon: "fa-solid fa-briefcase", group: "social" },
  { title: "Twitter", slug: "twitter", icon: "fa-brands fa-x-twitter", group: "social" },
  { title: "Bluesky", slug: "bluesky", icon: "fa-brands fa-bluesky", group: "social" },
  { title: "Mastodon", slug: "mastodon", icon: "fa-brands fa-mastodon", group: "social" },
  { title: "Pinterest", slug: "pinterest", icon: "fa-brands fa-pinterest", group: "social" },
  { title: "Letterboxd", slug: "letterboxd", icon: "fa-solid fa-film", group: "social" },

  // community (10)
  { title: "Telegram", slug: "telegram", icon: "fa-brands fa-telegram", group: "community" },
  { title: "Discord", slug: "discord", icon: "fa-brands fa-discord", group: "community" },
  { title: "Gravatar", slug: "gravatar", icon: "fa-solid fa-id-badge", group: "community" },
  { title: "Linktree", slug: "linktr.ee", icon: "fa-solid fa-link", group: "community" },
  { title: "Chess.com", slug: "chess", icon: "fa-solid fa-chess-knight", group: "community" },
  { title: "Lichess", slug: "lichess", icon: "fa-solid fa-chess-king", group: "community" },
  { title: "Monkeytype", slug: "monkeytype", icon: "fa-solid fa-keyboard", group: "community" },
  { title: "Duolingo", slug: "duolingo", icon: "fa-solid fa-language", group: "community" },
  { title: "Patreon", slug: "patreon", icon: "fa-brands fa-patreon", group: "community" },
  { title: "Coffee", slug: "buymeacoffee", icon: "fa-solid fa-mug-hot", group: "community" },
];

const CATEGORY_META = [
  { key: "code", title: "Code & Developer Hubs", icon: "fa-solid fa-code" },
  { key: "practice", title: "Competitive & Practice", icon: "fa-solid fa-trophy" },
  { key: "apps", title: "Packages, Apps & Showcase", icon: "fa-solid fa-cubes" },
  { key: "writing", title: "Writing, Blogs & Q&A", icon: "fa-solid fa-pen-nib" },
  { key: "social", title: "Video & Social Networks", icon: "fa-solid fa-at" },
  { key: "community", title: "Chat, Identity & Support", icon: "fa-solid fa-share-nodes" },
];

const FULLSCREEN_MODES = new Set([
  "orbit",
  "carousel",
  "sphere",
  "constellation",
  "spiral",
  "helix",
  "radar",
  "gravity",
  "streams",
  "dock",
  "palette",
  "terminal",
]);

const VALID_MODES = [
  "honeycomb",
  "orbit",
  "carousel",
  "sphere",
  "constellation",
  "spiral",
  "helix",
  "radar",
  "gravity",
  "streams",
  "metro",
  "dock",
  "keys",
  "bento",
  "palette",
  "terminal",
];
const MODE_STORAGE_KEY = "g1joshi_links_mode_v2";

function connectUrl(slug) {
  return `${CONNECT_BASE}${slug}/`;
}

// --- 1. Full-screen Orbit (11 + 20 + 30 = 61) ---
function buildOrbitLinks() {
  const stage = document.getElementById("orbit-stage");
  const container = document.getElementById("orbit-items");
  const guides = document.getElementById("orbit-guides");
  const status = document.getElementById("orbit-status");
  if (!stage || !container || !guides) return;

  const w = stage.clientWidth || window.innerWidth;
  const h = stage.clientHeight || window.innerHeight - 64;
  const cx = w / 2;
  const cy = h / 2;
  const rxMax = Math.max(95, cx - 54);
  const ryMax = Math.max(95, cy - 64);

  const ringSizes = [11, 20, 30];
  const ringScales = [0.36, 0.67, 0.96];

  guides.setAttribute("viewBox", `0 0 ${w} ${h}`);
  guides.innerHTML = ringScales
    .map(
      (s) =>
        `<ellipse cx="${cx}" cy="${cy}" rx="${(rxMax * s).toFixed(1)}" ry="${(
          ryMax * s
        ).toFixed(1)}" fill="none" stroke="rgba(0,163,255,0.18)" stroke-dasharray="5 6"/>`
    )
    .join("");

  container.innerHTML = "";
  let offset = 0;

  ringSizes.forEach((count, ringIdx) => {
    const startIdx = offset;
    const slice = ALL_CONNECT_LINKS.slice(offset, offset + count);
    offset += slice.length;
    const rx = rxMax * ringScales[ringIdx];
    const ry = ryMax * ringScales[ringIdx];

    slice.forEach((item, i) => {
      const angle = (Math.PI * 2 * i) / slice.length - Math.PI / 2 + ringIdx * 0.22;
      const x = Math.round(Math.cos(angle) * rx);
      const y = Math.round(Math.sin(angle) * ry);

      const anchor = document.createElement("a");
      anchor.className = `orbit-link${y > ryMax * 0.55 ? " tip-top" : ""}`;
      anchor.href = connectUrl(item.slug);
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", item.title);
      anchor.style.setProperty("--tx", `${x}px`);
      anchor.style.setProperty("--ty", `${y}px`);
      anchor.style.transitionDelay = `${(startIdx + i) * 7}ms`;

      anchor.addEventListener("mouseenter", () => {
        if (status) {
          status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      anchor.addEventListener("mouseleave", () => {
        if (status) {
          status.innerHTML = "Click <strong>G1</strong> to toggle · Hover any icon to preview";
        }
      });

      const icon = document.createElement("i");
      icon.className = item.icon;
      icon.setAttribute("aria-hidden", "true");

      const tooltip = document.createElement("span");
      tooltip.className = "orbit-tooltip";
      tooltip.textContent = item.title;

      anchor.append(icon, tooltip);
      container.appendChild(anchor);
    });
  });
}

// --- 2. Proper 4-Layer Centered Hexagon (N = 3*4*5 + 1 = 61) ---
function buildHoneycombGrid() {
  const grid = document.getElementById("honeycomb-grid");
  const preview = document.getElementById("honeycomb-preview");
  if (!grid) return;

  grid.innerHTML = "";
  const width = window.innerWidth;
  let pattern;
  let hexW;
  let hexGap;

  const availW = Math.max(280, (grid.clientWidth || width) - 24);
  const topOffset = grid.getBoundingClientRect().top || 128;
  const availH = Math.max(420, window.innerHeight - topOffset - 18);

  if (width >= 620) {
    pattern = [5, 6, 7, 8, 9, 8, 7, 6, 5];
    const hexWByWidth = availW / (9 + 8 * 0.11);
    const hexWByHeight = availH / (8.083 + 8 * 0.866 * 0.11);
    hexW = Math.floor(Math.max(54, Math.min(126, hexWByWidth, hexWByHeight)));
    hexGap = Math.max(5, Math.min(13, Math.round(hexW * 0.11)));
  } else {
    pattern = [4, 5, 4, 3, 4, 5, 4, 3, 4, 5, 4, 3, 4, 5, 4];
    hexW = Math.floor(Math.max(52, Math.min(84, availW / (5 + 4 * 0.1))));
    hexGap = Math.max(4, Math.min(8, Math.round(hexW * 0.1)));
  }

  const hexH = Math.round(hexW * 1.1547);
  grid.style.setProperty("--hex-w", `${hexW}px`);
  grid.style.setProperty("--hex-h", `${hexH}px`);
  grid.style.setProperty("--hex-gap", `${hexGap}px`);
  grid.style.setProperty("--hex-icon", `${Math.max(15, Math.min(28, Math.round(hexW * 0.25)))}px`);
  grid.style.setProperty("--hex-label", `${Math.max(8.5, Math.min(13, Number((hexW * 0.125).toFixed(1))))}px`);

  const defaultText = "Explore verified profiles via <code>G1Joshi.github.io/Connect/</code>";

  let cursor = 0;
  let rowIdx = 0;
  while (cursor < ALL_CONNECT_LINKS.length) {
    const size = pattern[rowIdx % pattern.length];
    const slice = ALL_CONNECT_LINKS.slice(cursor, cursor + size);
    cursor += slice.length;
    rowIdx += 1;

    const row = document.createElement("div");
    row.className = "hex-row";

    slice.forEach((item, colIdx) => {
      const tile = document.createElement("a");
      tile.className = "hex-tile";
      tile.href = connectUrl(item.slug);
      tile.target = "_blank";
      tile.rel = "noopener noreferrer";
      tile.setAttribute("aria-label", item.title);
      tile.title = `${item.title} — ${connectUrl(item.slug)}`;
      tile.style.setProperty("--hex-delay", `${(rowIdx * 4 + colIdx) * 18}ms`);

      tile.addEventListener("mouseenter", () => {
        if (preview) {
          preview.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      tile.addEventListener("mouseleave", () => {
        if (preview) preview.innerHTML = defaultText;
      });

      const inner = document.createElement("div");
      inner.className = "hex-inner";
      inner.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i>`;

      const label = document.createElement("span");
      label.textContent = item.title;
      inner.appendChild(label);

      tile.appendChild(inner);
      row.appendChild(tile);
    });

    grid.appendChild(row);
  }
}

// --- 3. Bento ---
function buildBentoGrid(query = "") {
  const grid = document.getElementById("bento-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const q = query.trim().toLowerCase();
  let totalMatches = 0;

  CATEGORY_META.forEach((cat) => {
    const items = ALL_CONNECT_LINKS.filter((item) => {
      if (item.group !== cat.key) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        cat.title.toLowerCase().includes(q)
      );
    });
    if (items.length === 0) return;
    totalMatches += items.length;

    const card = document.createElement("article");
    card.className = "bento-card";

    const header = document.createElement("div");
    header.className = "bento-card-header";
    header.innerHTML = `
      <div class="bento-title-wrap">
        <span class="bento-title-icon"><i class="${cat.icon}" aria-hidden="true"></i></span>
        <h2>${cat.title}</h2>
      </div>
    `;

    const pills = document.createElement("div");
    pills.className = "bento-pills";

    items.forEach((item) => {
      const link = document.createElement("a");
      link.className = "bento-pill";
      link.href = connectUrl(item.slug);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span><i class="fa-solid fa-arrow-up-right-from-square pill-arrow" aria-hidden="true"></i>`;
      pills.appendChild(link);
    });

    card.append(header, pills);
    grid.appendChild(card);
  });

  if (totalMatches === 0) {
    const empty = document.createElement("div");
    empty.className = "bento-empty";
    empty.textContent = `No profiles matched "${query}".`;
    grid.appendChild(empty);
  }
}

// --- 4. 3D Orbiting Carousel ---
let carouselRaf = null;
let carouselItems = [];
let carouselAngle = 0;
let carouselSpeed = 0.0042;
let carouselDragging = false;
let carouselLastX = 0;
let carouselSize = { w: 1200, h: 700 };

function updateCarouselSize() {
  const stage = document.getElementById("carousel-stage");
  if (!stage) return;
  carouselSize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
}

function initCarousel() {
  const stage = document.getElementById("carousel-stage");
  const container = document.getElementById("carousel-items");
  const status = document.getElementById("carousel-status");
  if (!stage || !container) return;

  updateCarouselSize();
  container.innerHTML = "";
  const tiers = [20, 21, 20];
  let offset = 0;
  carouselItems = [];

  tiers.forEach((count, tierIdx) => {
    const slice = ALL_CONNECT_LINKS.slice(offset, offset + count);
    offset += slice.length;
    const yFactor = tierIdx - 1;
    const dir = tierIdx % 2 === 1 ? -1.15 : 1;

    slice.forEach((item, i) => {
      const a = document.createElement("a");
      a.className = "carousel-card";
      a.href = connectUrl(item.slug);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span>`;
      a.addEventListener("mouseenter", () => {
        if (status) {
          status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      a.addEventListener("mouseleave", () => {
        if (status) status.innerHTML = "3D Orbiting Carousel · Move cursor or drag to steer";
      });
      container.appendChild(a);
      carouselItems.push({
        el: a,
        baseAngle: (Math.PI * 2 * i) / slice.length + tierIdx * 0.25,
        yFactor,
        dir,
      });
    });
  });
}

function drawCarousel() {
  if (document.body.dataset.mode !== "carousel") {
    carouselRaf = null;
    return;
  }

  carouselAngle += carouselSpeed;
  const { w, h } = carouselSize;
  const cx = w / 2;
  const cy = h * 0.47;
  const rx = Math.max(150, Math.min(w * 0.42, 490));
  const tierGap = Math.max(85, Math.min(h * 0.24, 155));

  carouselItems.forEach((p) => {
    const theta = p.baseAngle + carouselAngle * p.dir;
    const x = cx + Math.sin(theta) * rx;
    const z = Math.cos(theta);
    const y = cy + p.yFactor * tierGap + z * 24;
    const depth = (z + 1) / 2;
    const scale = 0.66 + depth * 0.46;

    p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    p.el.style.opacity = (0.28 + depth * 0.72).toFixed(2);
    p.el.style.zIndex = String(Math.round(depth * 100));
  });

  carouselRaf = requestAnimationFrame(drawCarousel);
}

// --- 5. Dock ---
let dockSelectedIdx = 0;

function selectDockIndex(idx) {
  dockSelectedIdx = (idx + ALL_CONNECT_LINKS.length) % ALL_CONNECT_LINKS.length;
  const item = ALL_CONNECT_LINKS[dockSelectedIdx];
  const bar = document.getElementById("dock-bar");
  if (bar) {
    bar.querySelectorAll(".dock-item").forEach((n, i) => {
      n.classList.toggle("is-selected", i === dockSelectedIdx);
    });
  }

  const spot = document.getElementById("dock-spotlight");
  if (!spot || !item) return;
  spot.querySelector(".spotlight-icon").innerHTML = `<i class="${item.icon}" aria-hidden="true"></i>`;
  spot.querySelector(".spotlight-group").textContent = item.group;
  spot.querySelector(".spotlight-title").textContent = item.title;
  spot.querySelector(".spotlight-url").textContent = connectUrl(item.slug);
  const cta = document.getElementById("spotlight-cta");
  if (cta) cta.href = connectUrl(item.slug);
}

function buildDock() {
  const bar = document.getElementById("dock-bar");
  if (!bar) return;
  bar.innerHTML = "";

  ALL_CONNECT_LINKS.forEach((item, idx) => {
    const a = document.createElement("a");
    a.className = `dock-item${idx === dockSelectedIdx ? " is-selected" : ""}`;
    a.href = connectUrl(item.slug);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = item.title;
    a.setAttribute("aria-label", item.title);
    a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i>`;

    a.addEventListener("mouseenter", () => selectDockIndex(idx));
    a.addEventListener("focus", () => selectDockIndex(idx));
    bar.appendChild(a);
  });

  selectDockIndex(dockSelectedIdx);
}

// --- 6. 3D Fibonacci Sphere (61) ---
let sphereRaf = null;
let spherePoints = [];
let sphereAngleX = 0.0018;
let sphereAngleY = 0.0028;
let sphereSize = { w: 1200, h: 720 };
let sphereDragging = false;
let sphereLastPointer = { x: 0, y: 0 };

function updateSphereSize() {
  const stage = document.getElementById("sphere-stage");
  if (!stage) return;
  sphereSize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
}

function initSphere() {
  const stage = document.getElementById("sphere-stage");
  const container = document.getElementById("sphere-items");
  const status = document.getElementById("sphere-status");
  if (!stage || !container) return;

  updateSphereSize();
  container.innerHTML = "";
  const n = ALL_CONNECT_LINKS.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  spherePoints = ALL_CONNECT_LINKS.map((item, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;

    const a = document.createElement("a");
    a.className = "sphere-link";
    a.href = connectUrl(item.slug);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span>`;

    a.addEventListener("mouseenter", () => {
      if (status) {
        status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    a.addEventListener("mouseleave", () => {
      if (status) {
        status.innerHTML = "3D Sphere · Move cursor or drag to rotate";
      }
    });

    container.appendChild(a);
    return { el: a, x, y, z };
  });
}

function drawSphere() {
  if (document.body.dataset.mode !== "sphere") {
    sphereRaf = null;
    return;
  }

  const { w, h } = sphereSize;
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.max(125, Math.min(w * 0.43, h * 0.4));

  const cosY = Math.cos(sphereAngleY);
  const sinY = Math.sin(sphereAngleY);
  const cosX = Math.cos(sphereAngleX);
  const sinX = Math.sin(sphereAngleX);

  spherePoints.forEach((p) => {
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    p.x = x1;
    p.y = y2;
    p.z = z2;

    const depth = (z2 + 1.4) / 2.4;
    const scale = 0.62 + depth * 0.52;
    const px = cx + x1 * radius;
    const py = cy + y2 * radius;

    p.el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(2)})`;
    p.el.style.opacity = (0.30 + depth * 0.70).toFixed(2);
    p.el.style.zIndex = String(Math.round(depth * 100));
  });

  sphereRaf = requestAnimationFrame(drawSphere);
}

// --- 7. Constellation (11 + 20 + 30 = 61) ---
let constellationRaf = null;
let constellationNodes = [];
let hoveredNodeIdx = -1;
let pointerPos = { x: -9999, y: -9999 };
let constellationSize = { w: 1200, h: 720 };

function initConstellation() {
  const stage = document.getElementById("constellation-stage");
  const container = document.getElementById("constellation-nodes");
  const status = document.getElementById("constellation-status");
  if (!stage || !container) return;

  constellationSize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
  const { w, h } = constellationSize;
  container.innerHTML = "";

  const cx = w / 2;
  const cy = h / 2;
  const maxRx = Math.max(115, cx - 44);
  const maxRy = Math.max(115, cy - 52);

  const ringFactors = [0.36, 0.67, 0.96];
  const ringCounts = [11, 20, 30];
  const ring1End = ringCounts[0];
  const ring2End = ring1End + ringCounts[1];

  constellationNodes = ALL_CONNECT_LINKS.map((item, idx) => {
    let ringIdx = 0;
    let posInRing = idx;
    if (idx >= ring1End && idx < ring2End) {
      ringIdx = 1;
      posInRing = idx - ring1End;
    } else if (idx >= ring2End) {
      ringIdx = 2;
      posInRing = idx - ring2End;
    }

    const ring = ringFactors[ringIdx];
    const baseAngle =
      (Math.PI * 2 * posInRing) / ringCounts[ringIdx] + ringIdx * 0.25;
    const speed = (ringIdx % 2 === 0 ? 1 : -1) * (0.0003 - ringIdx * 0.00005);

    const anchor = document.createElement("a");
    anchor.className = "star-node";
    anchor.href = connectUrl(item.slug);
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.setAttribute("aria-label", item.title);
    anchor.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span class="star-label">${item.title}</span>`;

    anchor.addEventListener("mouseenter", () => {
      hoveredNodeIdx = idx;
      if (status) {
        status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    anchor.addEventListener("mouseleave", () => {
      hoveredNodeIdx = -1;
      if (status) {
        status.innerHTML = "Hover any star to trace Connect links";
      }
    });
    container.appendChild(anchor);

    return {
      el: anchor,
      ring,
      baseAngle,
      speed,
      x: cx + Math.cos(baseAngle) * maxRx * ring,
      y: cy + Math.sin(baseAngle) * maxRy * ring,
    };
  });
}

function drawConstellation(now) {
  if (document.body.dataset.mode !== "constellation") {
    constellationRaf = null;
    return;
  }

  const canvas = document.getElementById("constellation-canvas");
  if (!canvas) return;

  const { w, h } = constellationSize;
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const maxRx = Math.max(115, cx - 44);
  const maxRy = Math.max(115, cy - 52);

  constellationNodes.forEach((node) => {
    const angle = node.baseAngle + now * node.speed;
    node.x = cx + Math.cos(angle) * maxRx * node.ring;
    node.y = cy + Math.sin(angle) * maxRy * node.ring;
    node.el.style.transform = `translate(${node.x.toFixed(1)}px, ${node.y.toFixed(1)}px)`;
  });

  constellationNodes.forEach((a, i) => {
    const isHot = i === hoveredNodeIdx;
    ctx.shadowBlur = isHot ? 14 : 0;
    ctx.shadowColor = "rgba(0, 163, 255, 0.85)";
    ctx.strokeStyle = isHot ? "rgba(0, 163, 255, 0.9)" : "rgba(0, 163, 255, 0.16)";
    ctx.lineWidth = isHot ? 2 : 0.9;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(a.x, a.y);
    ctx.stroke();

    const pDist = Math.hypot(a.x - pointerPos.x, a.y - pointerPos.y);
    if (pDist < 170) {
      ctx.strokeStyle = `rgba(0, 163, 255, ${(1 - pDist / 170) * 0.45})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pointerPos.x, pointerPos.y);
      ctx.lineTo(a.x, a.y);
      ctx.stroke();
    }

    let drawnNeighbors = 0;
    for (let j = i + 1; j < constellationNodes.length && drawnNeighbors < 2; j++) {
      const b = constellationNodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 140) {
        drawnNeighbors += 1;
        const edgeHot = i === hoveredNodeIdx || j === hoveredNodeIdx;
        ctx.strokeStyle = edgeHot
          ? "rgba(0, 163, 255, 0.8)"
          : `rgba(155, 168, 188, ${(1 - dist / 140) * 0.2})`;
        ctx.lineWidth = edgeHot ? 1.6 : 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  });

  constellationRaf = requestAnimationFrame(drawConstellation);
}

// --- 8. Terminal (61) ---
const commandHistory = [];
let historyCursor = -1;

function appendTerminalText(text, isStrong = false) {
  const out = document.getElementById("terminal-output");
  if (!out) return;
  const line = document.createElement("div");
  line.className = "term-line";
  if (isStrong) {
    const strong = document.createElement("strong");
    strong.textContent = text;
    line.appendChild(strong);
  } else {
    line.textContent = text;
  }
  out.appendChild(line);
  out.scrollTop = out.scrollHeight;
}

function appendTerminalLinks(items) {
  const out = document.getElementById("terminal-output");
  if (!out) return;
  const grid = document.createElement("div");
  grid.className = "term-grid";
  items.forEach((item) => {
    const a = document.createElement("a");
    a.className = "term-link";
    a.href = connectUrl(item.slug);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.slug}</span>`;
    grid.appendChild(a);
  });
  out.appendChild(grid);
  out.scrollTop = out.scrollHeight;
}

function runTerminalCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  commandHistory.unshift(cmd);
  historyCursor = -1;
  appendTerminalText(`visitor@g1joshi:~$ ${cmd}`, true);

  const lower = cmd.toLowerCase();
  if (lower === "clear") {
    const out = document.getElementById("terminal-output");
    if (out) out.innerHTML = "";
    return;
  }
  if (lower === "help") {
    appendTerminalText("Commands: ls | ls --all | grep <term> | open <slug> | mode <name> | whoami | clear");
    return;
  }
  if (lower === "whoami") {
    appendTerminalText("Jeevan Joshi (G1Joshi) — Software Engineer (iOS / Flutter / Design Systems)");
    return;
  }
  if (lower === "ls" || lower === "ls --all") {
    appendTerminalText(`Verified profiles under ${CONNECT_BASE}:`);
    appendTerminalLinks(ALL_CONNECT_LINKS);
    return;
  }
  if (lower.startsWith("mode ")) {
    const nextMode = lower.slice(5).trim();
    if (VALID_MODES.includes(nextMode)) {
      appendTerminalText(`Switching to mode "${nextMode}"...`);
      setMode(nextMode);
    } else {
      appendTerminalText(`Unknown mode "${nextMode}". Available: ${VALID_MODES.join(", ")}`);
    }
    return;
  }
  if (lower.startsWith("grep ")) {
    const q = lower.slice(5).trim();
    const matches = ALL_CONNECT_LINKS.filter(
      (i) => i.title.toLowerCase().includes(q) || i.slug.toLowerCase().includes(q) || i.group.includes(q)
    );
    if (matches.length === 0) {
      appendTerminalText(`No links matching "${q}".`);
    } else {
      appendTerminalText("Matching profiles:");
      appendTerminalLinks(matches);
    }
    return;
  }
  if (lower.startsWith("open ")) {
    const target = lower.slice(5).trim();
    const match = ALL_CONNECT_LINKS.find(
      (i) => i.slug.toLowerCase() === target || i.title.toLowerCase() === target
    );
    if (match) {
      const url = connectUrl(match.slug);
      appendTerminalText(`Opening ${url} ...`);
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      appendTerminalText(`Unknown slug "${target}". Run "ls" to see available slugs.`);
    }
    return;
  }

  const fallback = ALL_CONNECT_LINKS.filter(
    (i) => i.slug.toLowerCase().includes(lower) || i.title.toLowerCase().includes(lower)
  );
  if (fallback.length > 0) {
    appendTerminalLinks(fallback);
  } else {
    appendTerminalText(`Command not found: "${cmd}". Try "help" or "ls".`);
  }
}

// --- 8. Animated Spiral Phyllotaxis Vortex ---
let spiralRaf = null;
let spiralNodes = [];
let spiralSize = { w: 1200, h: 700 };
let spiralHoverPaused = false;
let spiralPhase = 0;
let spiralLastTime = 0;

function initSpiral() {
  const stage = document.getElementById("spiral-stage");
  const container = document.getElementById("spiral-items");
  const guides = document.getElementById("spiral-guides");
  const status = document.getElementById("spiral-status");
  if (!stage || !container || !guides) return;

  spiralSize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
  container.innerHTML = "";
  const n = ALL_CONNECT_LINKS.length;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  spiralNodes = ALL_CONNECT_LINKS.map((item, i) => {
    const t = Math.sqrt((i + 1.2) / (n + 1.2));
    const baseAngle = i * goldenAngle - Math.PI / 2;

    const a = document.createElement("a");
    a.className = "spiral-node";
    a.href = connectUrl(item.slug);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", item.title);
    a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span class="spiral-tip">${item.title}</span>`;

    a.addEventListener("mouseenter", () => {
      spiralHoverPaused = true;
      if (status) {
        status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    a.addEventListener("mouseleave", () => {
      spiralHoverPaused = false;
      if (status) {
        status.innerHTML = "Golden-angle spiral · Hover any node to inspect";
      }
    });
    container.appendChild(a);
    return { el: a, item, i, t, baseAngle };
  });
}

function drawSpiral(now) {
  if (document.body.dataset.mode !== "spiral") {
    spiralRaf = null;
    spiralLastTime = 0;
    return;
  }

  const dt = spiralLastTime ? Math.min(48, now - spiralLastTime) : 16;
  spiralLastTime = now;
  if (!spiralHoverPaused) {
    spiralPhase += dt * 0.00028;
  }

  const { w, h } = spiralSize;
  const cx = w / 2;
  const cy = h / 2;
  const maxRx = Math.max(115, cx - 52);
  const maxRy = Math.max(115, cy - 62);
  const pathParts = [];

  spiralNodes.forEach((node) => {
    const wave = 1 + 0.035 * Math.sin(now * 0.0022 - node.i * 0.25);
    const angle = node.baseAngle + spiralPhase;
    const px = cx + Math.cos(angle) * maxRx * node.t * wave;
    const py = cy + Math.sin(angle) * maxRy * node.t * wave;
    const scale = 0.88 + 0.18 * (0.5 + 0.5 * Math.sin(now * 0.0022 - node.i * 0.25));

    node.el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) scale(${scale.toFixed(2)})`;
    node.el.classList.toggle("tip-top", py - cy > maxRy * 0.55);
    pathParts.push(`${node.i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`);
  });

  const guides = document.getElementById("spiral-guides");
  if (guides) {
    guides.setAttribute("viewBox", `0 0 ${w} ${h}`);
    guides.innerHTML = `<path d="${pathParts.join(" ")}" fill="none" stroke="rgba(0,163,255,0.24)" stroke-width="1.3" stroke-dasharray="4 6"/>`;
  }

  spiralRaf = requestAnimationFrame(drawSpiral);
}

// --- 9. Kinetic Marquee Streams ---
function buildStreams() {
  const wrap = document.getElementById("streams-lanes");
  const status = document.getElementById("streams-status");
  if (!wrap) return;
  wrap.innerHTML = "";

  CATEGORY_META.forEach((cat, laneIdx) => {
    const items = ALL_CONNECT_LINKS.filter((i) => i.group === cat.key);
    if (items.length === 0) return;

    const lane = document.createElement("div");
    lane.className = `stream-lane${laneIdx % 2 === 1 ? " is-reverse" : ""}`;

    const track = document.createElement("div");
    track.className = "stream-track";
    track.style.setProperty("--dur", `${34 + laneIdx * 5}s`);

    const doubled = [...items, ...items];
    doubled.forEach((item) => {
      const a = document.createElement("a");
      a.className = "stream-chip";
      a.href = connectUrl(item.slug);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span><span class="stream-cat">${cat.key}</span>`;
      a.addEventListener("mouseenter", () => {
        if (status) {
          status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      a.addEventListener("mouseleave", () => {
        if (status) {
          status.innerHTML = "Hover any lane to pause · Click any pill to open";
        }
      });
      track.appendChild(a);
    });

    lane.appendChild(track);
    wrap.appendChild(lane);
  });
}

// --- 10. Gravity Interactive Physics Field ---
let gravityRaf = null;
let gravityOrbs = [];
let gravitySize = { w: 1200, h: 700 };
let gravityPointer = { x: -9999, y: -9999 };

function initGravity() {
  const stage = document.getElementById("gravity-stage");
  const container = document.getElementById("gravity-nodes");
  const status = document.getElementById("gravity-status");
  if (!stage || !container) return;

  gravitySize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
  const { w, h } = gravitySize;
  container.innerHTML = "";

  gravityOrbs = ALL_CONNECT_LINKS.map((item, idx) => {
    const orb = document.createElement("a");
    orb.className = "gravity-orb";
    orb.href = connectUrl(item.slug);
    orb.target = "_blank";
    orb.rel = "noopener noreferrer";
    orb.setAttribute("aria-label", item.title);
    orb.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span class="gravity-tip">${item.title}</span>`;

    orb.addEventListener("mouseenter", () => {
      if (status) {
        status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    orb.addEventListener("mouseleave", () => {
      if (status) status.innerHTML = "Interactive Gravity Field · Move cursor to ripple orbs";
    });
    container.appendChild(orb);

    const cols = Math.max(5, Math.ceil(Math.sqrt(ALL_CONNECT_LINKS.length * (w / h))));
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const rows = Math.ceil(ALL_CONNECT_LINKS.length / cols);
    const x = ((col + 0.5) / cols) * (w - 90) + 45;
    const y = ((row + 0.5) / rows) * (h - 110) + 45;
    const angle = idx * 2.39996;

    return {
      el: orb,
      x,
      y,
      vx: Math.cos(angle) * 0.42,
      vy: Math.sin(angle) * 0.42,
    };
  });
}

function drawGravity() {
  if (document.body.dataset.mode !== "gravity") {
    gravityRaf = null;
    return;
  }

  const canvas = document.getElementById("gravity-canvas");
  const { w, h } = gravitySize;
  const padX = 34;
  const padTop = 34;
  const padBottom = 64;

  gravityOrbs.forEach((orb) => {
    const dx = orb.x - gravityPointer.x;
    const dy = orb.y - gravityPointer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 1 && dist < 160) {
      const force = ((160 - dist) / 160) * 0.35;
      orb.vx += (dx / dist) * force;
      orb.vy += (dy / dist) * force;
    }

    orb.vx = Math.max(-1.8, Math.min(1.8, orb.vx * 0.992));
    orb.vy = Math.max(-1.8, Math.min(1.8, orb.vy * 0.992));
    if (Math.hypot(orb.vx, orb.vy) < 0.25) {
      orb.vx *= 1.04;
      orb.vy *= 1.04;
    }

    orb.x += orb.vx;
    orb.y += orb.vy;

    if (orb.x < padX) {
      orb.x = padX;
      orb.vx = Math.abs(orb.vx);
    } else if (orb.x > w - padX) {
      orb.x = w - padX;
      orb.vx = -Math.abs(orb.vx);
    }
    if (orb.y < padTop) {
      orb.y = padTop;
      orb.vy = Math.abs(orb.vy);
    } else if (orb.y > h - padBottom) {
      orb.y = h - padBottom;
      orb.vy = -Math.abs(orb.vy);
    }

    orb.el.style.transform = `translate(${orb.x.toFixed(1)}px, ${orb.y.toFixed(1)}px)`;
  });

  if (canvas) {
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < gravityOrbs.length; i++) {
      const a = gravityOrbs[i];
      let edges = 0;
      for (let j = i + 1; j < gravityOrbs.length && edges < 3; j++) {
        const b = gravityOrbs[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          edges += 1;
          ctx.strokeStyle = `rgba(0, 163, 255, ${(1 - d / 135) * 0.34})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  gravityRaf = requestAnimationFrame(drawGravity);
}

// --- 11. Command Palette ---
let paletteCategory = "all";
let paletteActiveIdx = 0;
let paletteMatches = ALL_CONNECT_LINKS;

function renderPaletteResults(query = "") {
  const catsWrap = document.getElementById("palette-cats");
  const listWrap = document.getElementById("palette-results");
  if (!listWrap) return;

  if (catsWrap) {
    catsWrap.innerHTML = "";
    [{ key: "all", label: "All" }, ...CATEGORY_META.map((c) => ({ key: c.key, label: c.key }))].forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${paletteCategory === c.key ? " is-active" : ""}`;
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        paletteCategory = c.key;
        paletteActiveIdx = 0;
        const input = document.getElementById("palette-input");
        renderPaletteResults(input ? input.value : "");
      });
      catsWrap.appendChild(btn);
    });
  }

  const q = query.trim().toLowerCase();
  paletteMatches = ALL_CONNECT_LINKS.filter((item) => {
    if (paletteCategory !== "all" && item.group !== paletteCategory) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q) ||
      item.group.includes(q)
    );
  });

  if (paletteActiveIdx >= paletteMatches.length) paletteActiveIdx = 0;
  listWrap.innerHTML = "";

  if (paletteMatches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "bento-empty";
    empty.textContent = `No profiles matched "${query}".`;
    listWrap.appendChild(empty);
    return;
  }

  paletteMatches.forEach((item, idx) => {
    const row = document.createElement("a");
    row.className = `palette-row${idx === paletteActiveIdx ? " is-active" : ""}`;
    row.href = connectUrl(item.slug);
    row.target = "_blank";
    row.rel = "noopener noreferrer";
    row.role = "option";
    row.setAttribute("aria-selected", String(idx === paletteActiveIdx));
    row.innerHTML = `
      <div class="palette-row-left">
        <span class="palette-row-icon"><i class="${item.icon}" aria-hidden="true"></i></span>
        <div>
          <div class="palette-row-title">${item.title}</div>
          <div class="palette-row-url">${connectUrl(item.slug)}</div>
        </div>
      </div>
      <span class="palette-row-tag">${item.group}</span>
    `;
    row.addEventListener("mouseenter", () => {
      paletteActiveIdx = idx;
      listWrap.querySelectorAll(".palette-row").forEach((el, i) => {
        el.classList.toggle("is-active", i === paletteActiveIdx);
      });
    });
    listWrap.appendChild(row);
  });
}

// --- 12. Sonar Radar ---
function buildRadar() {
  const dish = document.getElementById("radar-dish");
  const blipsWrap = document.getElementById("radar-blips");
  const status = document.getElementById("radar-status");
  if (!dish || !blipsWrap) return;

  const size = dish.clientWidth || Math.min(window.innerWidth, window.innerHeight) * 0.72;
  const maxR = Math.max(85, size / 2 - 22);
  blipsWrap.innerHTML = "";

  const rings = [11, 20, 30];
  const ringRadii = [0.34, 0.64, 0.94];
  let offset = 0;

  rings.forEach((count, ringIdx) => {
    const slice = ALL_CONNECT_LINKS.slice(offset, offset + count);
    offset += slice.length;
    const rad = maxR * ringRadii[ringIdx];

    slice.forEach((item, i) => {
      const theta = (Math.PI * 2 * i) / slice.length - Math.PI / 2 + ringIdx * 0.2;
      const bx = Math.cos(theta) * rad;
      const by = Math.sin(theta) * rad;

      const blip = document.createElement("a");
      blip.className = "radar-blip";
      blip.href = connectUrl(item.slug);
      blip.target = "_blank";
      blip.rel = "noopener noreferrer";
      blip.title = item.title;
      blip.setAttribute("aria-label", item.title);
      blip.style.setProperty("--bx", `${bx.toFixed(1)}px`);
      blip.style.setProperty("--by", `${by.toFixed(1)}px`);
      blip.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i>`;

      blip.addEventListener("mouseenter", () => {
        if (status) {
          status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      blip.addEventListener("mouseleave", () => {
        if (status) {
          status.innerHTML = "Sonar sweep locked · Hover any blip to inspect";
        }
      });

      blipsWrap.appendChild(blip);
    });
  });
}

// --- 13. 3D Double Helix ---
let helixRaf = null;
let helixItems = [];
let helixSize = { w: 1200, h: 700 };

function initHelix() {
  const stage = document.getElementById("helix-stage");
  const container = document.getElementById("helix-nodes");
  const status = document.getElementById("helix-status");
  if (!stage || !container) return;

  helixSize = {
    w: stage.clientWidth || window.innerWidth,
    h: stage.clientHeight || window.innerHeight - 64,
  };
  container.innerHTML = "";

  helixItems = ALL_CONNECT_LINKS.map((item, idx) => {
    const a = document.createElement("a");
    a.className = "helix-node";
    a.href = connectUrl(item.slug);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span>`;

    a.addEventListener("mouseenter", () => {
      if (status) {
        status.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    a.addEventListener("mouseleave", () => {
      if (status) {
        status.innerHTML = "3D Double Helix · Hover any base node to inspect";
      }
    });

    container.appendChild(a);
    return { el: a, item, idx };
  });
}

function drawHelix(now) {
  if (document.body.dataset.mode !== "helix") {
    helixRaf = null;
    return;
  }

  const svg = document.getElementById("helix-rungs");
  const { w, h } = helixSize;
  const n = helixItems.length;
  const pairs = Math.ceil(n / 2);
  const padX = Math.min(90, w * 0.08);
  const spanX = Math.max(200, w - padX * 2);
  const cy = h * 0.48;
  const ampY = Math.max(65, Math.min(h * 0.34, 210));
  const lines = [];

  for (let p = 0; p < pairs; p++) {
    const t = pairs > 1 ? p / (pairs - 1) : 0.5;
    const x = padX + t * spanX;
    const phase = p * 0.42 + now * 0.0014;

    const aIdx = p * 2;
    const bIdx = aIdx + 1;

    const yA = cy + Math.sin(phase) * ampY;
    const zA = Math.cos(phase);
    const sA = 0.72 + ((zA + 1) / 2) * 0.42;

    const yB = cy + Math.sin(phase + Math.PI) * ampY;
    const zB = Math.cos(phase + Math.PI);
    const sB = 0.72 + ((zB + 1) / 2) * 0.42;

    if (aIdx < n) {
      const nodeA = helixItems[aIdx];
      nodeA.el.style.transform = `translate(${x.toFixed(1)}px, ${yA.toFixed(1)}px) translate(-50%, -50%) scale(${sA.toFixed(2)})`;
      nodeA.el.style.opacity = (0.45 + ((zA + 1) / 2) * 0.55).toFixed(2);
      nodeA.el.style.zIndex = String(Math.round((zA + 1) * 50));
    }

    if (bIdx < n) {
      const nodeB = helixItems[bIdx];
      nodeB.el.style.transform = `translate(${x.toFixed(1)}px, ${yB.toFixed(1)}px) translate(-50%, -50%) scale(${sB.toFixed(2)})`;
      nodeB.el.style.opacity = (0.45 + ((zB + 1) / 2) * 0.55).toFixed(2);
      nodeB.el.style.zIndex = String(Math.round((zB + 1) * 50));

      lines.push(`<line x1="${x.toFixed(1)}" y1="${yA.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yB.toFixed(1)}" stroke="rgba(0,163,255,0.28)" stroke-width="1.5"/>`);
    }
  }

  if (svg) {
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.innerHTML = lines.join("");
  }

  helixRaf = requestAnimationFrame(drawHelix);
}

// --- 14. Connect Metro Transit Map ---
function buildMetro() {
  const wrap = document.getElementById("metro-lines");
  const preview = document.getElementById("metro-preview");
  if (!wrap) return;
  wrap.innerHTML = "";
  const defaultPreview = "Express transit lines via <code>G1Joshi.github.io/Connect/</code>";

  CATEGORY_META.forEach((cat) => {
    const items = ALL_CONNECT_LINKS.filter((i) => i.group === cat.key);
    if (items.length === 0) return;

    const card = document.createElement("article");
    card.className = "metro-line-card";

    const head = document.createElement("div");
    head.className = "metro-line-head";
    head.innerHTML = `<span class="metro-badge">${cat.key} line</span><span>${cat.title}</span>`;

    const track = document.createElement("div");
    track.className = "metro-track";

    items.forEach((item) => {
      const a = document.createElement("a");
      a.className = "metro-station";
      a.href = connectUrl(item.slug);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span>`;
      a.addEventListener("mouseenter", () => {
        if (preview) {
          preview.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
        }
      });
      a.addEventListener("mouseleave", () => {
        if (preview) preview.innerHTML = defaultPreview;
      });
      track.appendChild(a);
    });

    card.append(head, track);
    wrap.appendChild(card);
  });
}

// --- 15. RGB Keycap Deck ---
function buildKeys() {
  const board = document.getElementById("keys-board");
  const preview = document.getElementById("keys-preview");
  if (!board) return;
  board.innerHTML = "";
  const defaultPreview = "Tactile RGB deck via <code>G1Joshi.github.io/Connect/</code>";

  ALL_CONNECT_LINKS.forEach((item, idx) => {
    const key = document.createElement("a");
    key.className = "keycap";
    key.href = connectUrl(item.slug);
    key.target = "_blank";
    key.rel = "noopener noreferrer";
    key.style.setProperty("--key-delay", `${(idx % 12) * 140}ms`);
    key.innerHTML = `<i class="${item.icon}" aria-hidden="true"></i><span>${item.title}</span>`;
    key.addEventListener("mouseenter", () => {
      if (preview) {
        preview.innerHTML = `<strong>${item.title}</strong> · <code>G1Joshi.github.io/Connect/${item.slug}/</code>`;
      }
    });
    key.addEventListener("mouseleave", () => {
      if (preview) preview.innerHTML = defaultPreview;
    });
    board.appendChild(key);
  });
}

// --- 16. Terminal ---
function initTerminal() {
  const out = document.getElementById("terminal-output");
  if (!out || out.dataset.initialized) return;
  out.dataset.initialized = "1";
  appendTerminalText(`G1Joshi Connect Shell — routing verified profiles via ${CONNECT_BASE}`);
  runTerminalCommand("ls");
}

function setMode(mode, focusInput = false) {
  const normalized = VALID_MODES.includes(mode) ? mode : "honeycomb";
  document.body.dataset.mode = normalized;
  document.body.classList.toggle("is-fullscreen", FULLSCREEN_MODES.has(normalized));

  VALID_MODES.forEach((m) => {
    const view = document.getElementById(`${m}-view`);
    if (view) view.hidden = m !== normalized;
  });

  document.querySelectorAll("[data-switch-mode]").forEach((btn) => {
    const active = btn.getAttribute("data-switch-mode") === normalized;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (normalized === "honeycomb") {
    buildHoneycombGrid();
  } else if (normalized === "orbit") {
    requestAnimationFrame(buildOrbitLinks);
  } else if (normalized === "carousel") {
    requestAnimationFrame(() => {
      if (carouselItems.length === 0) initCarousel();
      else updateCarouselSize();
      if (!carouselRaf) carouselRaf = requestAnimationFrame(drawCarousel);
    });
  } else if (normalized === "bento") {
    const search = document.getElementById("bento-search");
    buildBentoGrid(search ? search.value : "");
  } else if (normalized === "dock") {
    buildDock();
  } else if (normalized === "sphere") {
    if (spherePoints.length === 0) initSphere();
    else updateSphereSize();
    if (!sphereRaf) sphereRaf = requestAnimationFrame(drawSphere);
  } else if (normalized === "constellation") {
    requestAnimationFrame(() => {
      initConstellation();
      if (!constellationRaf) constellationRaf = requestAnimationFrame(drawConstellation);
    });
  } else if (normalized === "spiral") {
    requestAnimationFrame(() => {
      initSpiral();
      if (!spiralRaf) spiralRaf = requestAnimationFrame(drawSpiral);
    });
  } else if (normalized === "streams") {
    buildStreams();
  } else if (normalized === "gravity") {
    requestAnimationFrame(() => {
      initGravity();
      if (!gravityRaf) gravityRaf = requestAnimationFrame(drawGravity);
    });
  } else if (normalized === "palette") {
    const pInput = document.getElementById("palette-input");
    renderPaletteResults(pInput ? pInput.value : "");
    if (focusInput && pInput) pInput.focus();
  } else if (normalized === "radar") {
    requestAnimationFrame(buildRadar);
  } else if (normalized === "helix") {
    requestAnimationFrame(() => {
      initHelix();
      if (!helixRaf) helixRaf = requestAnimationFrame(drawHelix);
    });
  } else if (normalized === "metro") {
    buildMetro();
  } else if (normalized === "keys") {
    buildKeys();
  } else if (normalized === "terminal") {
    initTerminal();
    if (focusInput) {
      const input = document.getElementById("terminal-input");
      if (input) input.focus();
    }
  }

  try {
    localStorage.setItem(MODE_STORAGE_KEY, normalized);
    const url = new URL(window.location.href);
    url.searchParams.set("mode", normalized);
    window.history.replaceState({}, "", url.toString());
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const orbitStage = document.getElementById("orbit-stage");
  const orbitCore = document.getElementById("orbit-core");
  const orbitStatus = document.getElementById("orbit-status");

  if (orbitCore && orbitStage) {
    orbitCore.addEventListener("click", () => {
      const isOpen = orbitStage.classList.toggle("is-open");
      orbitCore.setAttribute("aria-expanded", String(isOpen));
      if (orbitStatus) {
        orbitStatus.innerHTML = isOpen
          ? "Click <strong>G1</strong> to toggle · Hover any icon to preview"
          : "Click <strong>G1</strong> to expand profiles";
      }
    });
  }

  document.querySelectorAll("[data-switch-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.getAttribute("data-switch-mode"), true);
    });
  });

  const bentoSearch = document.getElementById("bento-search");
  if (bentoSearch) {
    bentoSearch.addEventListener("input", () => {
      buildBentoGrid(bentoSearch.value);
    });
  }

  const dockPrev = document.getElementById("dock-prev");
  const dockNext = document.getElementById("dock-next");
  if (dockPrev) dockPrev.addEventListener("click", () => selectDockIndex(dockSelectedIdx - 1));
  if (dockNext) dockNext.addEventListener("click", () => selectDockIndex(dockSelectedIdx + 1));

  const sphereStage = document.getElementById("sphere-stage");
  if (sphereStage) {
    sphereStage.addEventListener("pointerdown", (e) => {
      sphereDragging = true;
      sphereLastPointer = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("pointerup", () => {
      sphereDragging = false;
    });
    sphereStage.addEventListener("mousemove", (e) => {
      if (sphereDragging) {
        sphereAngleY = (e.clientX - sphereLastPointer.x) * 0.006;
        sphereAngleX = -(e.clientY - sphereLastPointer.y) * 0.006;
        sphereLastPointer = { x: e.clientX, y: e.clientY };
      } else {
        const rect = sphereStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        sphereAngleY = nx * 0.014;
        sphereAngleX = -ny * 0.014;
      }
    });
    sphereStage.addEventListener("mouseleave", () => {
      sphereAngleX = 0.0018;
      sphereAngleY = 0.0028;
    });
  }

  const carouselStage = document.getElementById("carousel-stage");
  if (carouselStage) {
    carouselStage.addEventListener("pointerdown", (e) => {
      carouselDragging = true;
      carouselLastX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      carouselDragging = false;
    });
    carouselStage.addEventListener("mousemove", (e) => {
      if (carouselDragging) {
        carouselAngle += (e.clientX - carouselLastX) * 0.005;
        carouselLastX = e.clientX;
      } else {
        const rect = carouselStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        carouselSpeed = nx * 0.016;
      }
    });
    carouselStage.addEventListener("mouseleave", () => {
      carouselSpeed = 0.0042;
    });
  }

  const gravityStage = document.getElementById("gravity-stage");
  if (gravityStage) {
    gravityStage.addEventListener("mousemove", (e) => {
      const rect = gravityStage.getBoundingClientRect();
      gravityPointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });
    gravityStage.addEventListener("mouseleave", () => {
      gravityPointer = { x: -9999, y: -9999 };
    });
  }

  const constellationStage = document.getElementById("constellation-stage");
  if (constellationStage) {
    constellationStage.addEventListener("mousemove", (e) => {
      const rect = constellationStage.getBoundingClientRect();
      pointerPos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });
    constellationStage.addEventListener("mouseleave", () => {
      pointerPos = { x: -9999, y: -9999 };
    });
  }

  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(termInput.value);
      termInput.value = "";
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (historyCursor + 1 < commandHistory.length) {
          historyCursor += 1;
          termInput.value = commandHistory[historyCursor];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyCursor > 0) {
          historyCursor -= 1;
          termInput.value = commandHistory[historyCursor];
        } else {
          historyCursor = -1;
          termInput.value = "";
        }
      } else if (e.key === "Tab") {
        const val = termInput.value.trim().toLowerCase();
        if (val.startsWith("open ")) {
          e.preventDefault();
          const prefix = val.slice(5);
          const match = ALL_CONNECT_LINKS.find((i) => i.slug.startsWith(prefix));
          if (match) termInput.value = `open ${match.slug}`;
        } else if (val.startsWith("mode ")) {
          e.preventDefault();
          const prefix = val.slice(5);
          const m = VALID_MODES.find((name) => name.startsWith(prefix));
          if (m) termInput.value = `mode ${m}`;
        }
      }
    });
  }

  const paletteInput = document.getElementById("palette-input");
  if (paletteInput) {
    paletteInput.addEventListener("input", () => {
      paletteActiveIdx = 0;
      renderPaletteResults(paletteInput.value);
    });
    paletteInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" && paletteMatches.length > 0) {
        e.preventDefault();
        paletteActiveIdx = (paletteActiveIdx + 1) % paletteMatches.length;
        renderPaletteResults(paletteInput.value);
        const active = document.querySelector("#palette-results .palette-row.is-active");
        if (active) active.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp" && paletteMatches.length > 0) {
        e.preventDefault();
        paletteActiveIdx = (paletteActiveIdx - 1 + paletteMatches.length) % paletteMatches.length;
        renderPaletteResults(paletteInput.value);
        const active = document.querySelector("#palette-results .palette-row.is-active");
        if (active) active.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && paletteMatches[paletteActiveIdx]) {
        e.preventDefault();
        window.open(connectUrl(paletteMatches[paletteActiveIdx].slug), "_blank", "noopener,noreferrer");
      }
    });
  }

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      runTerminalCommand(chip.getAttribute("data-cmd") || "");
    });
  });

  const params = new URLSearchParams(window.location.search);
  let initialMode = params.get("mode");
  if (!VALID_MODES.includes(initialMode)) {
    try {
      initialMode = localStorage.getItem(MODE_STORAGE_KEY);
    } catch (_) {}
  }
  setMode(VALID_MODES.includes(initialMode) ? initialMode : "honeycomb", false);

  window.addEventListener("resize", () => {
    const mode = document.body.dataset.mode;
    if (mode === "orbit") {
      buildOrbitLinks();
    } else if (mode === "carousel") {
      updateCarouselSize();
    } else if (mode === "honeycomb") {
      buildHoneycombGrid();
    } else if (mode === "sphere") {
      updateSphereSize();
    } else if (mode === "constellation") {
      initConstellation();
    } else if (mode === "spiral") {
      initSpiral();
    } else if (mode === "gravity") {
      initGravity();
    } else if (mode === "radar") {
      buildRadar();
    } else if (mode === "helix") {
      initHelix();
    }
  });
});

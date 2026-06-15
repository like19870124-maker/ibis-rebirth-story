const ASSET_DIR = "朱鹮舞神州-图片素材/";

const navItems = [
  { id: "hero", labelIndex: 2 },
  { id: "intro", labelIndex: 3 },
  { id: "search", labelIndex: 4 },
  { id: "rescue", labelIndex: 5 },
  { id: "coexistence", labelIndex: 6 },
  { id: "world", labelIndex: 7 },
  { id: "postscript", labelIndex: 8 },
];

const sections = [
  {
    id: "intro",
    titleIndex: 9,
    eyebrow: "",
    range: [10, 34],
    features: [
      { after: 20, type: "image", src: "FhEEY9VCy-i0LPW9T3UZOj0cDN9e.gif", className: "wide chart pale" },
      { after: 26, type: "image", src: "FhM8Kr_yEKuVySeFwflvA3AYg4c3.gif", className: "wide chart dark" },
      { after: 34, type: "quote", indices: [29, 30, 31, 32, 33, 34] },
    ],
  },
  {
    id: "search",
    titleIndex: 35,
    eyebrowIndex: 36,
    range: [37, 77],
    features: [
      { after: 37, type: "image", src: "FmBEZoFs2KJc5T2v9GX5f5xU0mEo.jpg", className: "photo small", captionIndex: 37 },
      { after: 46, type: "image", src: "lhVrrOQvxBnMZHIUsj2SrUQFUGNF.png", className: "map", captionIndex: 46 },
      { after: 52, type: "image", src: "Fr0CJ8G0cbh9DrbwlyupdXVCy0de.png", className: "map tall", captionIndex: 52 },
      { after: 58, type: "image", src: "FoRHYI-mk-GiqZgKX4_Yk_ldzH3B.jpeg", className: "photo" },
      { after: 62, type: "image", src: "Fr8y6mWDBskf07d5sFIoUpUBFgHN.png", className: "illustration" },
      { after: 67, type: "image", src: "FiXqKNKsZxo2r2qEWibKWiTkwh-_.jpg", className: "full-bleed", captionIndex: 67 },
      { after: 74, type: "stat", indices: [70, 71, 72, 73] },
    ],
  },
  {
    id: "rescue",
    titleIndex: 78,
    eyebrowIndex: 79,
    range: [80, 150],
    features: [
      { after: 82, type: "image", src: "Fi9lJMiHc_JbnR964F67U-L4DlIr.png", className: "illustration", captionIndex: 82 },
      { after: 97, type: "image", src: "FlszCdhgUfQulNssfM7M29Y4P0VR.png", className: "illustration" },
      { after: 98, type: "image", src: "FpojcRzPbdzBkwHQ-EsTqu5Qgx13.png", className: "timeline", captionIndex: 98 },
      { after: 100, type: "image", src: "FgC5RzThi5tqkGVI4ADdhviweqwL.jpg", className: "poster" },
      { after: 106, type: "stat", indices: [106, 107, 108, 109, 110] },
      { after: 114, type: "image", src: "FpojcRzPbdzBkwHQ-EsTqu5Qgx13.png", className: "map tall", captionIndex: 114 },
      { after: 117, type: "image", src: "FuwxcfT3nkjjjcncSS8lgPNXgX5d.jpg", className: "diagram", captionIndex: 117 },
      { after: 128, type: "image", src: "FmS6Wx0ESTIBdmlEnPyAcr4SWSRG.png", className: "portrait-round" },
      { after: 132, type: "image", src: "FmqAPqvgweC7izEF-o8GwHPdsLrf.png", className: "diagram", captionIndex: 132 },
      { after: 137, type: "image", src: "Fvv6-_--7n4Zs0fGHmk_YlS2_66O.gif", className: "wide chart dark" },
      { after: 147, type: "image", src: "Fu5x1c-_6dDgo8ZayQ4RSEq0kdUr.jpg", className: "network", captionIndex: 147 },
      { after: 150, type: "stat", indices: [148, 149, 150] },
    ],
  },
  {
    id: "coexistence",
    titleIndex: 151,
    eyebrowIndex: 152,
    range: [153, 175],
    features: [
      { after: 156, type: "image", src: "Fji4Zem-YWweyrNMyw1thUO38rYv.png", className: "photo" },
      { after: 160, type: "image", src: "FnCZLS0tQ512r5lne5Q-QZq6OlKp.png", className: "illustration" },
      { after: 170, type: "image", src: "Fjrp2yDCFTqGTzFe_vpH-oXmWYXS.gif", className: "wide chart dark", captionIndex: 170 },
      { after: 173, type: "image", src: "FpXCJs-lsZVBxaXJa63RxpOatKPQ.jpg", className: "data" },
      { after: 175, type: "image", src: "FnmkSve7k7uCtVYW3J5qZEydHlA_.png", className: "icon-round" },
    ],
  },
  {
    id: "world",
    titleIndex: 176,
    eyebrowIndex: 177,
    range: [178, 213],
    features: [
      { after: 187, type: "image", src: "FsstiW4YWIPPAgknZDaKX7ZHiSn7.gif", className: "wide chart dark" },
      { after: 191, type: "image", src: "FmfeJFmwxdxlXvK_pm8vtqwUvusB.png", className: "photo", captionIndex: 192 },
      { after: 194, type: "image", src: "FmS6Wx0ESTIBdmlEnPyAcr4SWSRG.png", className: "icon-round" },
      { after: 201, type: "image", src: "FvED36sEWIp_sAbwkhP4GxhA3TKo.gif", className: "wide chart dark" },
      { after: 207, type: "image", src: "FnmkSve7k7uCtVYW3J5qZEydHlA_.png", className: "diagram" },
      { after: 213, type: "image-grid", items: [
        { src: "Fh3OC69H7ZachEl2KypAJMxFbpob.jpg", captionIndex: 211 },
        { src: "Fji4Zem-YWweyrNMyw1thUO38rYv.png", captionIndex: 213 },
      ] },
    ],
  },
  {
    id: "postscript",
    titleIndex: 214,
    eyebrow: "",
    range: [215, 244],
    features: [
      { after: 229, type: "image", src: "FsT_nuMtvLveBDzE52ehE7qTIVxe.png", className: "signature", captionIndex: 230 },
      { after: 237, type: "image", src: "头图.png", className: "finale" },
    ],
  },
];

function text(paragraphs, oneBasedIndex) {
  return paragraphs[oneBasedIndex - 1] || "";
}

function makeEl(tag, className, content) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content !== undefined) el.textContent = content;
  return el;
}

function imageFigure(feature, paragraphs) {
  const figure = makeEl("figure", `media reveal ${feature.className || ""}`.trim());
  const img = makeEl("img");
  img.src = ASSET_DIR + feature.src;
  img.alt = "";
  img.loading = "lazy";
  figure.appendChild(img);
  const captionText = feature.captionIndex ? text(paragraphs, feature.captionIndex) : feature.caption;
  if (captionText) figure.appendChild(makeEl("figcaption", "", captionText));
  return figure;
}

function quoteBlock(feature, paragraphs) {
  const block = makeEl("div", "quote-block reveal");
  feature.indices.forEach((index) => block.appendChild(makeEl("p", "", text(paragraphs, index))));
  return block;
}

function statBlock(feature, paragraphs) {
  const block = makeEl("div", "stat-block reveal");
  feature.indices.forEach((index) => block.appendChild(makeEl("p", "", text(paragraphs, index))));
  return block;
}

function imageGrid(feature, paragraphs) {
  const grid = makeEl("div", "image-grid reveal");
  feature.items.forEach((item) => {
    const fig = makeEl("figure", "");
    const img = makeEl("img");
    img.src = ASSET_DIR + item.src;
    img.alt = "";
    img.loading = "lazy";
    fig.appendChild(img);
    if (item.captionIndex) fig.appendChild(makeEl("figcaption", "", text(paragraphs, item.captionIndex)));
    grid.appendChild(fig);
  });
  return grid;
}

function featureNode(feature, paragraphs) {
  if (feature.type === "image") return imageFigure(feature, paragraphs);
  if (feature.type === "quote") return quoteBlock(feature, paragraphs);
  if (feature.type === "stat") return statBlock(feature, paragraphs);
  if (feature.type === "image-grid") return imageGrid(feature, paragraphs);
  return document.createDocumentFragment();
}

function buildNav(paragraphs) {
  const nav = document.getElementById("siteNav");
  const list = makeEl("ol");
  navItems.forEach((item) => {
    const li = makeEl("li");
    const a = makeEl("a", "", text(paragraphs, item.labelIndex));
    a.href = `#${item.id}`;
    a.dataset.target = item.id;
    li.appendChild(a);
    list.appendChild(li);
  });
  nav.appendChild(list);
}

function buildSection(section, paragraphs) {
  const sec = makeEl("section", "story-section");
  sec.id = section.id;

  const header = makeEl("header", "section-header reveal");
  const title = makeEl("h2", "", text(paragraphs, section.titleIndex));
  header.appendChild(title);
  const eyebrow = section.eyebrowIndex ? text(paragraphs, section.eyebrowIndex) : section.eyebrow;
  if (eyebrow) header.appendChild(makeEl("p", "section-eyebrow", eyebrow));
  sec.appendChild(header);

  const featuresByAfter = new Map();
  const emphasized = new Set();
  section.features.forEach((feature) => {
    if (!featuresByAfter.has(feature.after)) featuresByAfter.set(feature.after, []);
    featuresByAfter.get(feature.after).push(feature);
    if ((feature.type === "quote" || feature.type === "stat") && feature.indices) {
      feature.indices.forEach((index) => emphasized.add(index));
    }
  });

  for (let index = section.range[0]; index <= section.range[1]; index += 1) {
    if (index !== section.titleIndex && index !== section.eyebrowIndex && !emphasized.has(index)) {
      const paragraph = makeEl("p", "copy reveal", text(paragraphs, index));
      sec.appendChild(paragraph);
    }
    const features = featuresByAfter.get(index) || [];
    features.forEach((feature) => sec.appendChild(featureNode(feature, paragraphs)));
  }

  return sec;
}

function setupInteractions() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle("active", link.dataset.target === entry.target.id));
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll("#hero, .story-section").forEach((section) => sectionObserver.observe(section));
}

async function init() {
  const response = await fetch("source-text.json");
  const paragraphs = await response.json();
  buildNav(paragraphs);
  const story = document.getElementById("story");
  sections.forEach((section) => story.appendChild(buildSection(section, paragraphs)));
  setupInteractions();
}

init();

const categories = {
  illustration: "Illustration",
  branding: "Branding & packaging",
  digital: "Digital & motion",
  print: "Print & campaigns",
};

const projects = [
  ["11", "Fashion Illustration", "illustration", false, "fashion"],
  ["18", "Beekem", "branding", false, "beekem"],
  ["07", "Egret — Mall Mock-up", "illustration", true, "mall"],
  ["03", "Bird and Blossoms", "illustration"],
  ["04", "Peanut Gallery", "illustration"],
  ["15", "Lumino Liqueur — Kamikaze Sours", "branding", true],
  ["14", "Lumino Liqueur — Vodka", "branding", true],
  ["16", "Lumino Liqueur — Old Kentucky", "branding", true, "old-kentucky"],
  ["05", "Clean Surfaces", "illustration", true, "clean-surfaces"],
  ["09", "Mr Fox", "illustration", true],
  ["08", "Smelly", "illustration"],
  ["10", "Manzi — Rand Water", "illustration"],
  ["13", "So Sweet", "branding"],
  ["17", "Nigerian Night Clubs", "branding", true],
  ["20", "Power Hour", "branding"],
  ["21", "La Cotte Farm", "branding"],
  ["22", "Firechicken", "branding"],
  ["24", "Invitations", "print", true],
  ["25", "WorkFit", "print"],
  ["33", "System Training", "digital"],
  ["34", "Leadership Course", "digital"],
  ["35", "Learning Pathway", "digital"],
  ["waste-management", "Waste Management Poster", "print", false, "waste-management-poster"],
];

const forestryArt = [
  ["28448_507305.jpeg", "Forestry worker spraying a fire from a backpack tank"],
  ["807417_290676.jpeg", "Forestry worker tending burning debris along a cleared strip"],
  ["772329_370198.jpeg", "Firefighter directing a hose at flames in a forest"],
  ["8940_435065.jpeg", "Two forestry workers clearing a firebreak with hand tools"],
  ["344012_557441.jpeg", "Forestry worker using a backpack blower beside a ground fire"],
];

const cleanedImages = {
  "03": "cleaned/03_Bird_and_Blossoms.webp",
  "04": "cleaned/04_Peanut_Gallery.webp",
  "07": "egret-mall.webp",
  "09": "mr-fox-art.jpg",
  "10": "cleaned/10_Manzi_Rand_Water.webp",
  "11": "cleaned/11_Fashion_Illustration_Crop.webp",
  "13": "cleaned/13_So_Sweet.webp",
  "14": "cleaned/14_Lumino_Vodka_Crop.webp",
  "15": "cleaned/15_Kamikaze_Sours.webp",
  "17": "nightclubs-art.jpg",
  "18": "beekem-art.jpg",
  "20": "power-hour-art.jpg",
  "21": "cleaned/21_La_Cotte_Farm.webp",
  "24": "invitations-artwork.jpg",
  "25": "cleaned/25_WorkFit.webp",
  "33": "cleaned/33_System_Training.webp",
  "34": "cleaned/34_Leadership_Course.webp",
  "35": "cleaned/35_Learning_Pathway.webp",
  "waste-management": "waste-management-poster.jpg",
};

const projectDetails = {
  "waste-management": {
    description: "An illustrated decision tree that helps forestry teams sort waste and choose a disposal route based on local services.",
    alt: "Illustrated flowchart for sorting organic, recyclable and general waste and choosing a disposal route at a forest management unit.",
  },
  "08": {
    images: [["smelly-illustration", "Illustration for Smelly"], ["smelly-bag", "Smelly illustration on a drawstring bag"]],
  },
  "18": {
    description: "The brief was to create a conventional, yet fresh, dish-washing liquid label. This was an enjoyable project and the outcome was great!",
  },
  "22": {
    images: [["firechicken-mark", "Firechicken logo against watercolour"], ["firechicken-phone", "Firechicken logo displayed on a phone"]],
  },
  "24": {
    description: "An events company would commission me to create simple, yet impactful invitations for the events they were organising. These invitations were exciting, as there were always different themes for each event.",
  },
  "07": {
    description: "I developed a mixed-media illustration for a shopping-centre campaign. I sketched the egret in graphite, paired it with vector foliage, and applied the finished artwork to a large-format retail display.",
  },
  "03": {
    images: [["bird-and-blossoms", "Bird perched among flowering branches"], ["bird-notebook", "The illustration applied to a notebook cover"]],
    description: "A personal illustration of a bird among flowering branches. The notebook mock-up shows how the artwork translates to stationery.",
  },
  "04": {
    images: [["peanut-illustration", "A crowd of hand-drawn peanut characters"], ["peanut-poster", "The Peanut Gallery stand-up comedy poster"]],
    description: "I drew a crowd of peanut characters for a stand-up comedy poster at Johannesburg’s Civic Theater. Their expressions and gestures give the audience a character of its own.",
  },
  "16": {
    images: [["kentucky-photo", "Old Kentucky label on an amber bottle"], ["kentucky-label", "Old Kentucky label with vintage lettering and illustration"]],
    description: "A label design for Lumino Liqueur’s Old Kentucky, a bourbon-style spirit aperitif. Vintage lettering, decorative borders, and an illustrated barrel scene give the bottle its identity.",
  },
  "05": {
    cards: [
      ["clean-deli.webp", "Deli display case", "Illustrated deli display case with sparkling glass"],
      ["clean-roasting-pan.webp", "Roasting pan", "Monochrome illustration of a roasting pan and rack"],
      ["clean-flyer.webp", "Simple Green flyer", "Simple Green flyers featuring illustrations of a sink and stovetop"],
    ],
    description: "I created sketch-style illustrations in Photoshop for a cleaning product manual. Each drawing shows a different use for the cleaner, from kitchen equipment to display cases.",
  },
  "10": {
    images: [["manzi-illustration", "Three poses of the Manzi water mascot"]],
    description: "I illustrated Manzi, Rand Water’s educational mascot, in several poses and with different props to support lessons about water.",
  },
  "13": {
    images: [["so-sweet-labels", "Three illustrated So Sweet labels"], ["so-sweet-tins", "The three So Sweet labels applied to tins"]],
    description: "Three character-led labels for So Sweet, each with its own colour palette and expression. The tin mock-ups show how the designs work together as a range.",
  },
  "21": {
    description: "A proposed identity for La Cotte Farm in Franschhoek. The farm’s old mill inspired the hand-drawn emblem, shown here on a wine bottle.",
  },
  "25": {
    description: "A set of promotional materials for the WorkFit campaign. The roll-up banner and business cards use the same visual identity across two very different formats.",
  },
};

const videoIds = ["3vMZqluoiao", "lZj_5AsDfzo", "lji1crqpxaY", "IcMaGycQetU"];
const videoTitles = ["World Wildlife Day", "Tracer", "Focus on Forestry 2023", "Empower Advert 2024"];
const dialog = document.querySelector("#lightbox");
const artwork = dialog.querySelector("img");
const artworkLabel = dialog.querySelector("#lightbox-label");

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

const artworkRatios = {
  "art/cleaned/11_Fashion_Illustration_Crop.webp": "1570 / 2260",
  "art/cleaned/14_Lumino_Vodka_Crop.webp": "3470 / 2080",
  "art/smelly-illustration.jpg": "1038 / 977",
  "art/smelly-bag.jpg": "957 / 1113",
  "art/firechicken-mark.jpg": "1140 / 872",
  "art/firechicken-phone.jpg": "1056 / 1179",
  "art/kentucky-photo.jpg": "1738 / 2304",
  "art/kentucky-label.jpg": "1530 / 1856",
  "art/waste-management-poster.jpg": "2382 / 3368",
};

function artButton(source, title, alt = title, fullSource = source) {
  const button = element("button", "art-card");
  button.type = "button";
  button.setAttribute("aria-label", "Enlarge " + title);
  const image = element("img");
  // Reserve space for artwork with a custom aspect ratio before lazy loading.
  const ratio = artworkRatios[source];
  if (ratio) image.style.setProperty("--artwork-ratio", ratio);
  image.src = source;
  image.alt = alt;
  image.loading = "lazy";
  image.decoding = "async";
  button.append(image);
  button.addEventListener("click", () => {
    artwork.src = fullSource;
    artwork.alt = alt;
    artworkLabel.textContent = title;
    dialog.showModal();
  });
  return button;
}

function imageCard(source, title, type, wide, details, cleanedImage) {
  const card = element("figure", wide || details?.images ? "feature" : "");
  if (details?.cards) {
    const deck = element("div", "art-deck");
    for (const [file, label, alt] of details.cards) {
      const button = artButton("art/" + file, label, alt);
      button.append(element("span", "art-deck-label", label));
      deck.append(button);
    }
    card.append(deck);
  } else if (cleanedImage) {
    card.append(artButton("art/" + cleanedImage, title, details?.alt ?? title));
  } else if (details?.images) {
    const panels = element("div", "project-panels");
    panels.dataset.count = details.images.length;
    for (const [file, alt] of details.images) {
      panels.append(artButton("art/" + file + ".jpg", alt));
    }
    card.append(panels);
  } else {
    card.append(artButton(source, title));
  }
  const caption = element("figcaption", "project-caption");
  caption.append(element("span", "project-title", title));
  if (details?.description) caption.append(element("p", "project-description", details.description));
  if (type) caption.append(element("span", "project-type", type));
  card.append(caption);
  return card;
}

const projectGrids = {
  illustration: document.querySelector("#illustration-grid"),
  branding: document.querySelector("#packaging-grid"),
  digital: document.querySelector("#work-grid"),
  print: document.querySelector("#work-grid"),
};
const featuredGrid = document.querySelector("#featured-grid");
const wastePosterDisplay = document.querySelector("#waste-poster-display");
for (const [file, title, category, wide, anchor] of projects) {
  const featured = anchor === "fashion" || anchor === "beekem";
  const card = imageCard(
    "art/" + file + ".jpg", title, categories[category], wide, projectDetails[file], cleanedImages[file]
  );
  if (anchor) card.id = anchor;
  const grid = featured ? featuredGrid : projectGrids[category];
  (anchor === "waste-management-poster" ? wastePosterDisplay : grid).append(card);
}

function setupImageCarousel(carousel, images) {
  const track = carousel.querySelector(".image-carousel-track");
  const counter = carousel.querySelector(".image-carousel-count");
  const [previous, next] = carousel.querySelectorAll(".image-carousel-controls button");
  const count = images.length;
  let currentSlide = -1;
  let requestedSlide = null;

  images.forEach(({ source, title, alt, fullSource, fullWidth }, index) => {
    const slide = element("div", "image-carousel-slide");
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (index + 1) + " of " + count);
    const button = artButton(source, title, alt, fullSource);
    if (fullWidth) {
      const image = button.querySelector("img");
      image.sizes = "100vw";
      image.srcset = source + " 1080w, " + fullSource + " " + fullWidth + "w";
    }
    slide.append(button);
    track.append(slide);
  });

  function readPosition() {
    if (!track.clientWidth) return;
    const index = Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
    if (index === currentSlide) return;
    currentSlide = index;
    counter.textContent = (index + 1) + " / " + count;
  }

  function step(direction) {
    requestedSlide = ((requestedSlide ?? currentSlide) + direction + count) % count;
    track.scrollTo({ left: requestedSlide * track.clientWidth });
  }

  function releaseTarget() {
    requestedSlide = null;
    readPosition();
  }

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  track.addEventListener("scroll", readPosition, { passive: true });
  track.addEventListener("scrollend", releaseTarget);
  track.addEventListener("pointerdown", releaseTarget, { passive: true });
  track.addEventListener("wheel", releaseTarget, { passive: true });
  track.addEventListener("focusin", releaseTarget);
  carousel.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  });
  readPosition();
}

setupImageCarousel(document.querySelector("#forestry"), forestryArt.map(([file, alt], index) => ({
  source: "art/forestry/" + file,
  title: "Forestry illustration " + (index + 1),
  alt,
  fullSource: "art/forestry/high/" + file,
  fullWidth: 1860,
})));

const wasteIllustrationTitles = [
  "Banana peel",
  "Waste sorting bins",
  "Recyclable bottles",
  "Recyclable can",
  "Fish bones",
  "Waste bin character",
  "Orange peel",
  "Waste pit",
  "Waste collection",
  "Waste collection truck",
  "Landfill illustration",
  "Apple core",
  "Pickup truck",
];
setupImageCarousel(document.querySelector("#waste-illustrations"), wasteIllustrationTitles.map((title, index) => ({
  source: "art/waste-management/" + String(index + 1).padStart(2, "0") + ".webp",
  title,
  alt: title,
})));

const siteHeader = document.querySelector(".site-header-bar");
const measureSiteHeader = () => {
  document.documentElement.style.setProperty("--site-header-height", siteHeader.offsetHeight + "px");
};
measureSiteHeader();
new ResizeObserver(measureSiteHeader).observe(siteHeader);

const videoGrid = document.querySelector("#video-grid");
videoIds.forEach((id, index) => {
  const title = videoTitles[index];
  const featured = index === 0 || index === videoIds.length - 1;
  const card = element("figure", featured ? "video-featured" : "");
  const player = element("div", "video-player");
  const play = element("button", "video-play");
  play.type = "button";
  play.setAttribute("aria-label", "Play " + title);
  const poster = element("img");
  poster.alt = "";
  poster.loading = "lazy";
  const previews = ["maxresdefault", "sddefault", "hqdefault"];
  function usePreview() {
    const size = previews.shift();
    if (size) poster.src = "https://i.ytimg.com/vi/" + id + "/" + size + ".jpg";
    else poster.remove();
  }
  poster.addEventListener("error", usePreview);
  poster.addEventListener("load", () => {
    if (poster.naturalWidth <= 120) usePreview();
  });
  usePreview();
  const icon = element("span", "", "▶");
  icon.setAttribute("aria-hidden", "true");
  play.append(poster, icon);
  play.addEventListener("click", () => {
    const frame = element("iframe");
    frame.title = title;
    frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    player.replaceChildren(frame);
    frame.focus();
  });
  const caption = element("figcaption");
  const source = element("a", "video-source", "Watch on YouTube ↗");
  source.href = "https://www.youtube.com/watch?v=" + id;
  source.target = "_blank";
  source.rel = "noopener";
  caption.append(element("span", "project-title", title), source);
  player.append(play);
  card.append(player, caption);
  videoGrid.append(card);
});

function portfolioVideo(title, file) {
  const player = element("div", "video-player");
  const video = element("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.poster = "videos/" + file + ".jpg";
  video.setAttribute("aria-label", title);

  const source = element("source");
  source.src = "videos/" + file + ".mp4";
  source.type = "video/mp4";
  video.append(source);
  player.append(video);
  return player;
}

const complianceTitle = "Compliance Management Organisation";
const complianceVideo = element("figure", "video-featured");
complianceVideo.append(
  portfolioVideo(complianceTitle, "compliance-management-organisation"),
  element("figcaption", "project-title", complianceTitle),
);
videoGrid.append(complianceVideo);
document.querySelector("#dj-roach-player").append(portfolioVideo("DJ Roach", "dj-roach"));

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => artwork.removeAttribute("src"));



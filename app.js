/* =====================================================================
   Salt & Ember — Restaurant Framework
   Filterable menu, gallery + lightbox, reviews, and reservation form
   ===================================================================== */

const CONFIG = {
  heroBgQuery: "restaurant interior warm",
  chefQuery: "chef portrait kitchen",
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  ownerEmail: "hello@saltandember.example",
  businessName: "Salt & Ember",
  phone: "(905) 555-0127",
};

/* ---------- Menu (edit this to change the menu — no HTML needed) ----------
   tags: V = vegetarian, VG = vegan, GF = gluten-free, S = spicy            */
const CATEGORIES = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "woodfired", label: "Wood-Fired" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

const MENU = [
  { cat: "starters", name: "Charred Sourdough & Whipped Butter", desc: "House loaf kissed by the oven, smoked sea salt.", price: 9, tags: ["V"] },
  { cat: "starters", name: "Crispy Brussels Sprouts", desc: "Maple-chili glaze, toasted almonds.", price: 14, tags: ["VG", "GF", "S"] },
  { cat: "starters", name: "Burrata & Heirloom Tomato", desc: "Basil oil, aged balsamic, cracked pepper.", price: 17, tags: ["V", "GF"] },
  { cat: "starters", name: "Ember-Roasted Wings", desc: "Smoked paprika rub, house ranch.", price: 16, tags: ["GF", "S"] },
  { cat: "mains", name: "Braised Short Rib", desc: "Red-wine jus, parsnip purée, gremolata.", price: 34, tags: ["GF"] },
  { cat: "mains", name: "Pan-Seared Ontario Trout", desc: "Brown butter, capers, charred lemon.", price: 29, tags: ["GF"] },
  { cat: "mains", name: "Wild Mushroom Risotto", desc: "Carnaroli rice, thyme, pecorino.", price: 26, tags: ["V", "GF"] },
  { cat: "mains", name: "Harvest Bowl", desc: "Roasted squash, quinoa, kale, tahini dressing.", price: 22, tags: ["VG", "GF"] },
  { cat: "woodfired", name: "Margherita", desc: "San Marzano tomato, fior di latte, basil.", price: 18, tags: ["V"] },
  { cat: "woodfired", name: "Fennel Sausage & Hot Honey", desc: "Mozzarella, chili flake, local honey.", price: 22, tags: ["S"] },
  { cat: "woodfired", name: "Forest Mushroom & Taleggio", desc: "Roasted garlic cream, fresh thyme.", price: 21, tags: ["V"] },
  { cat: "woodfired", name: "Smoked Prosciutto & Arugula", desc: "Shaved parmesan, lemon oil.", price: 23, tags: [] },
  { cat: "desserts", name: "Basque Cheesecake", desc: "Burnt top, macerated Niagara berries.", price: 12, tags: ["V", "GF"] },
  { cat: "desserts", name: "Dark Chocolate Torte", desc: "Espresso cream, candied hazelnut.", price: 13, tags: ["V", "GF"] },
  { cat: "desserts", name: "Seasonal Fruit Crumble", desc: "Oat crisp, coconut ice cream.", price: 11, tags: ["VG"] },
  { cat: "drinks", name: "Ember Old Fashioned", desc: "Smoked maple, Canadian rye, orange peel.", price: 15, tags: [] },
  { cat: "drinks", name: "Niagara Riesling", desc: "6 oz pour, crisp and dry.", price: 12, tags: ["VG", "GF"] },
  { cat: "drinks", name: "Local Craft Draught", desc: "Rotating taps from Hamilton breweries.", price: 8, tags: [] },
  { cat: "drinks", name: "House-Made Sodas", desc: "Rhubarb-ginger or cherry-lime.", price: 5, tags: ["VG", "GF"] },
];

const DIETARY = [
  { id: "all", label: "Everything" },
  { id: "V", label: "Vegetarian" },
  { id: "VG", label: "Vegan" },
  { id: "GF", label: "Gluten-free" },
  { id: "S", label: "Spicy 🌶" },
];

/* ---------- Gallery (query → pinned photo below) ---------- */
const GALLERY = [
  { query: "wood fired pizza", label: "Pizza in the wood-fired oven" },
  { query: "plated fine dining", label: "Plated main from the pass" },
  { query: "fresh pasta dish", label: "Fresh pasta of the day" },
  { query: "craft cocktail bar", label: "Cocktails from the bar" },
  { query: "dessert plate elegant", label: "Dessert plate" },
  { query: "restaurant table setting", label: "The dining room, set for service" },
];

/* ---------- Reviews ---------- */
const REVIEWS = [
  { quote: "The short rib falls apart the second your fork touches it. Best meal we've had in Hamilton, full stop.", name: "Sarah M." },
  { quote: "Booked for our anniversary — the staff made it feel special without being fussy. The wood-fired pizza is a must.", name: "Daniel & Priya" },
  { quote: "Great cocktails, a warm room, and they actually take vegan seriously. The harvest bowl is fantastic.", name: "Jess T." },
];

// --- Demo photos: pinned Pexels shots, keyed by query -------------------
// Direct image URLs load with the page — no API call, no key, no pop-in.
// To change a photo: browse pexels.com, copy the image address, paste here.
const PEXELS_PHOTOS = {
  "restaurant interior warm": { u: "https://images.pexels.com/photos/14590691/pexels-photo-14590691.jpeg", p: "Jonathan Borba" },
  "wood fired pizza": { u: "https://images.pexels.com/photos/6223172/pexels-photo-6223172.jpeg", p: "Antonius Ferret" },
  "plated fine dining": { u: "https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg", p: "Rene Terp" },
  "fresh pasta dish": { u: "https://images.pexels.com/photos/27298485/pexels-photo-27298485.jpeg", p: "Nadin Sh" },
  "craft cocktail bar": { u: "https://images.pexels.com/photos/8551435/pexels-photo-8551435.jpeg", p: "Dasha Klimova" },
  "dessert plate elegant": { u: "https://images.pexels.com/photos/35476025/pexels-photo-35476025.jpeg", p: "Burak Eroglu" },
  "restaurant table setting": { u: "https://images.pexels.com/photos/17057034/pexels-photo-17057034.jpeg", p: "Matheus Bertelli" },
  "chef portrait kitchen": { u: "https://images.pexels.com/photos/24252237/pexels-photo-24252237.jpeg", p: "Adriano Bragi" },
};
// Size an image via Pexels CDN params (w = width; pxCrop also crops to w×h)
const px = (u, w) => `${u}?auto=compress&cs=tinysrgb&w=${w}`;
const pxCrop = (u, w, h) => `${u}?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// --- Menu: category tabs + dietary filter ---
let activeCat = CATEGORIES[0].id;
let activeDiet = "all";
const TAG_LABELS = { V: "V", VG: "VG", GF: "GF", S: "🌶" };

function renderMenuTabs() {
  $("menuTabs").innerHTML = CATEGORIES.map((c) =>
    `<button class="menu-tab ${c.id === activeCat ? "active" : ""}" role="tab" aria-selected="${c.id === activeCat}" onclick="setMenuCat('${c.id}')">${esc(c.label)}</button>`
  ).join("");
}

function renderMenuChips() {
  $("menuChips").innerHTML = DIETARY.map((d) =>
    `<button class="menu-chip ${d.id === activeDiet ? "active" : ""}" aria-pressed="${d.id === activeDiet}" onclick="setMenuDiet('${d.id}')">${esc(d.label)}</button>`
  ).join("");
}

function renderMenu() {
  const items = MENU.filter((m) => m.cat === activeCat && (activeDiet === "all" || m.tags.includes(activeDiet)));
  $("menuGrid").innerHTML = items.map((m) => `
    <div class="menu-item">
      <div class="menu-item-top">
        <h3>${esc(m.name)}</h3>
        <span class="dots" aria-hidden="true"></span>
        <span class="price">$${m.price}</span>
      </div>
      <p>${esc(m.desc)}</p>
      ${m.tags.length ? `<div class="menu-tags">${m.tags.map((t) => `<span class="menu-tag">${TAG_LABELS[t] || esc(t)}</span>`).join("")}</div>` : ""}
    </div>`).join("");
  $("menuEmpty").hidden = items.length > 0;
}

function setMenuCat(id) {
  activeCat = id;
  renderMenuTabs();
  renderMenu();
}

function setMenuDiet(id) {
  activeDiet = id;
  renderMenuChips();
  renderMenu();
}

// --- Gallery + lightbox ---
const galleryPhotos = GALLERY
  .map((g) => ({ ...g, ph: PEXELS_PHOTOS[g.query] }))
  .filter((g) => g.ph);
let lightboxIndex = 0;

function renderGallery() {
  $("galleryGrid").innerHTML = galleryPhotos.map((g, i) => `
    <button onclick="openLightbox(${i})" aria-label="View photo: ${esc(g.label)}">
      <img src="${esc(pxCrop(g.ph.u, 640, 480))}" alt="${esc(g.label)}" ${i < 3 ? "" : 'loading="lazy"'}
           onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="#262019"/><circle cx="500" cy="120" r="60" fill="#e0813f" opacity=".4"/></svg>`)}'">
    </button>`).join("");
}

function showLightboxPhoto() {
  const g = galleryPhotos[lightboxIndex];
  $("lightboxImg").src = px(g.ph.u, 1600);
  $("lightboxImg").alt = g.label;
  $("lightboxCaption").textContent = `${g.label} — photo: ${g.ph.p} / Pexels`;
}

function openLightbox(i) {
  lightboxIndex = i;
  showLightboxPhoto();
  $("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  $("lightbox").hidden = true;
  document.body.style.overflow = "";
}

function lightboxStep(dir) {
  lightboxIndex = (lightboxIndex + dir + galleryPhotos.length) % galleryPhotos.length;
  showLightboxPhoto();
}

$("lightboxClose").addEventListener("click", closeLightbox);
$("lightboxPrev").addEventListener("click", () => lightboxStep(-1));
$("lightboxNext").addEventListener("click", () => lightboxStep(1));
$("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightboxStep(-1);
  if (e.key === "ArrowRight") lightboxStep(1);
});

// --- Reviews ---
function renderReviews() {
  $("reviewsGrid").innerHTML = REVIEWS.map((r) => `
    <div class="review-card">
      <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“${esc(r.quote)}”</blockquote>
      <cite>— ${esc(r.name)}</cite>
    </div>`).join("");
}

// --- Reservation form ---
const reservationForm = $("reservationForm");
const reserveNote = $("reserveNote");
const KEY_PLACEHOLDER = "YOUR_WEB3FORMS_ACCESS_KEY";

async function submitReservation(formData) {
  const firstName = String(formData.get("name") || "there").split(" ")[0];
  const btn = reservationForm.querySelector('button[type="submit"]');

  if (formData.get("botcheck")) return; // honeypot

  if (!CONFIG.web3formsKey || CONFIG.web3formsKey === KEY_PLACEHOLDER) {
    // Demo sites use .example addresses: confirm on screen instead of opening an email app
    if (/\.example$/.test(CONFIG.ownerEmail)) {
      toast("Demo only: nothing was sent. On a live site, this goes to the business.");
      return;
    }
    const subject = encodeURIComponent(`Reservation request — ${formData.get("name") || ""} · party of ${formData.get("party") || "?"}`);
    const body = encodeURIComponent([...formData.entries()].filter(([k]) => k !== "botcheck").map(([k, v]) => `${k}: ${v}`).join("\n"));
    window.location.href = `mailto:${CONFIG.ownerEmail}?subject=${subject}&body=${body}`;
    toast(`Opening your email app to send your reservation request…`);
    return;
  }

  const fd = new FormData();
  fd.append("access_key", CONFIG.web3formsKey);
  fd.append("subject", `📅 NEW RESERVATION — ${formData.get("name") || "website"} · party of ${formData.get("party") || "?"}`);
  fd.append("from_name", CONFIG.businessName);
  fd.append("botcheck", "");
  fd.append("Name", formData.get("name") || "");
  fd.append("Phone", formData.get("phone") || "");
  fd.append("Email", formData.get("email") || "");
  fd.append("Party size", formData.get("party") || "");
  fd.append("Date", formData.get("date") || "");
  fd.append("Time", formData.get("time") || "");
  fd.append("Occasion", formData.get("occasion") || "");
  fd.append("Notes", formData.get("notes") || "");

  btn.disabled = true;
  const orig = btn.textContent;
  btn.textContent = "Sending…";

  try {
    if (window.PSFormConsent) PSFormConsent.stamp(fd); // timestamped privacy/marketing consent
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: fd });
    const data = await res.json();
    if (res.ok && data.success) {
      reservationForm.reset();
      toast(`Thanks ${firstName}! Your reservation request has been sent — we'll confirm by email shortly.`);
      reserveNote.textContent = "Sent ✓ — we'll confirm within a few hours.";
    } else {
      throw new Error(data.message || "Send failed");
    }
  } catch (_) {
    toast(`Couldn't send your request — please call ${CONFIG.phone} or email ${CONFIG.ownerEmail}.`);
    reserveNote.textContent = `Something went wrong. Please call ${CONFIG.phone} or email ${CONFIG.ownerEmail}.`;
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
}

reservationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  submitReservation(new FormData(reservationForm));
});

// --- Mobile nav toggle ---
const navToggle = $("navToggle");
const navLinks = $("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", false);
}));
document.addEventListener("click", (e) => {
  if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// --- Toast notifications ---
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => (t.hidden = true), 300);
  }, 3500);
}

// --- Hero background + chef photo ---
function loadPinnedPhotos() {
  const hero = PEXELS_PHOTOS[CONFIG.heroBgQuery];
  if (hero) $("heroBg").style.backgroundImage = `url("${px(hero.u, 1600)}")`;
  const chef = PEXELS_PHOTOS[CONFIG.chefQuery];
  if (chef) $("chefPhoto").src = pxCrop(chef.u, 800, 1067);
}

// --- Init ---
renderMenuTabs();
renderMenuChips();
renderMenu();
renderGallery();
renderReviews();
loadPinnedPhotos();

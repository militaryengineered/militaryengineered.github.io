/* Shared by every page: header, footer, cards, the Shorts window. Content lives in data.js. */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const secs = t => t.split(":").reduce((a, n) => a * 60 + +n, 0);
const clock = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const day = d => { const [y, m, n] = d.split("-"); return new Date(y, m - 1, n).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); };
const videoOf = id => VIDEOS.find(v => v.id === id);
const chapterOf = (v, t) => v.chapters.find(c => c[0] === t);
const page = (id, t) => `video.html?v=${id}` + (t && t !== "0:00" ? `&t=${secs(t)}` : "");
const embed = (id, t = 0) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&start=${t}`;
/* YouTube refuses to play inside a page opened straight from disk, so there we link out instead. */
const fromDisk = location.protocol === "file:";
const SUBSCRIBE = CHANNEL + "?sub_confirmation=1";

/* Views, likes and comments come from stats.json, which GitHub refreshes from YouTube every 3 hours.
   Pages render first and the numbers fill in after; without them the site works as before. */
let STATS = { items: {} };
const statOf = id => STATS.items[id] || {};
const many = (n, word) => n.toLocaleString("en-US") + " " + word + (n === 1 ? "" : "s");
const tally = (id, keys = ["views", "likes"]) => keys.filter(k => statOf(id)[k] !== undefined).map(k => many(statOf(id)[k], k.slice(0, -1))).join(" · ");
const nums = (id, keys) => `<span class="small mute nums" data-n="${id}"${keys ? ` data-k="${keys}"` : ""}>${tally(id, keys?.split(" "))}</span>`;
const fillNums = () => document.querySelectorAll("[data-n]").forEach(e => e.textContent = tally(e.dataset.n, e.dataset.k?.split(" ")));
const getStats = u => fetch(u).then(r => r.ok ? r.json() : Promise.reject());
const statsReady = (location.hostname.endsWith("github.io")
  ? getStats("https://raw.githubusercontent.com/militaryengineered/militaryengineered.github.io/main/stats.json").catch(() => getStats("stats.json"))
  : getStats("stats.json")).then(s => { STATS = s; fillNums(); return true; }, () => false);

/* Share buttons: the phone's share sheet where there is one, otherwise copy the link */
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-share]");
  if (!b) return;
  const url = new URL(b.dataset.share, location.href).href, label = b.dataset.label ??= b.textContent;
  try {
    if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ title: b.dataset.title, url });
    else { await navigator.clipboard.writeText(url); b.textContent = "Link copied"; setTimeout(() => b.textContent = label, 2500); }
  } catch (err) { if (err.name !== "AbortError") prompt("Copy this link", url); }
});

const thumb = (id, alt = "") => `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const tall = id => `<img src="https://i.ytimg.com/vi/${id}/oar2.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const videoCard = (v, mark = esc) => `<a class="card" href="${page(v.id)}"><span class="shot">${thumb(v.id)}<time>${v.length}</time></span><h3>${mark(v.title)}</h3><span class="small mute">${day(v.date)}</span>${nums(v.id)}</a>`;
const shortCard = (s, mark = esc) => `<button class="short" data-short="${s.id}"><span class="shot">${tall(s.id)}<time>${clock(s.seconds)}</time></span><h3>${mark(s.title)}</h3>${nums(s.id)}</button>`;

const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 3h42v42H3z" fill="none" stroke="#d6d9dc" stroke-width="3"/><text x="24" y="28" text-anchor="middle" font-family="Roboto Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="20" fill="#d6d9dc">ME</text><path d="M12 35h24" stroke="#ffcf1f" stroke-width="3"/></svg>`;
const MAG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6"/></svg>`;
const mirror = d => `<path d="${d}"/><path d="${d}" transform="matrix(-1 0 0 1 100 0)"/>`;
const ICONS = {
  f14: mirror("M49.5 2 53 16 55 33 65 51 98 65 98 70 67 70 65 76 78 89 78 95 64 92 62 97 56 97 54 91 49.5 91Z"),
  f35: mirror("M49.5 5 54 20 57 34 64 39 94 59 94 65 68 70 66 75 84 88 83 94 64 91 57 90 56 96 49.5 96Z"),
  harrier: mirror("M49.5 3 53 12 55 27 62 31 62 40 93 60 94 66 89 67 61 63 57 69 55 80 69 90 69 94 53 92 51 98 49.5 98Z"),
  carrier: `<path fill-rule="evenodd" d="M46 1 60 3 67 18 67 40 73 40 73 60 67 60 67 90 61 98 44 98 41 72 28 60 26 32 38 22ZM57 88 60 87 40 34 37 35ZM50 8 50 30 53 30 53 8Z"/>`,
  seat: `<path d="M34 4h24l3 20H36zM37 28h24l5 34H41zM40 66h42l6 8-3 14H44zM70 2h7l13 84h-7zM80 50h6l2 12h-8zM52 90h14l-7 9z"/>`,
};

{
  const here = location.pathname.split("/").pop() || "index.html", tab = new URLSearchParams(location.search).get("show");
  const nav = [["library.html?show=videos","Videos"],["library.html?show=shorts","Shorts"],["library.html?show=chapters","Chapters"],["about.html","About"],["support.html","Support"]];
  $("#top").innerHTML = `<div class="wrap"><a class="logo" href="index.html">${LOGO}Military Engineered</a><nav aria-label="Main">${nav.map(([h, n]) =>
    `<a href="${h}"${(here.startsWith("library") && h.includes("show=" + tab)) || h === here ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav><a class="btn" href="${SUBSCRIBE}">Subscribe</a></div>`;
  $("#foot").innerHTML = `<div class="wrap"><div><a class="logo" href="index.html">${LOGO}Military Engineered</a><p>Military tech, explained in 3D.<br>No hype, no politics, just the engineering.</p></div>
    <div><h2>Watch</h2><ul>${nav.slice(0, 3).map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul></div>
    <div><h2>Machines</h2><ul>${MACHINES.map(([k, n]) => `<li><a href="library.html?machine=${k}">${n}</a></li>`).join("")}</ul></div>
    <div><h2>Channel</h2><ul><li><a href="about.html">About</a></li><li><a href="${CHANNEL}">YouTube</a></li><li><a href="${SUBSCRIBE}">Subscribe</a></li><li><a href="support.html">Support</a></li></ul></div>
    <p class="note">Independent channel. Not affiliated with or endorsed by any military, government department or manufacturer.</p></div>`;
}

/* Shorts open in a window over the page */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-short]");
  if (!b) return;
  const s = SHORTS.find(x => x.id === b.dataset.short), v = videoOf(s.video);
  if (fromDisk) { location.href = "https://www.youtube.com/shorts/" + s.id; return; }
  let d = $("dialog");
  if (!d) {
    d = document.body.appendChild(document.createElement("dialog"));
    d.addEventListener("click", ev => { if (ev.target === d || ev.target.closest(".close")) d.close(); });
    d.addEventListener("close", () => d.innerHTML = "");
  }
  d.setAttribute("aria-label", s.title);
  d.innerHTML = `<iframe src="${embed(s.id)}" title="${esc(s.title)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div class="in"><h2>${esc(s.title)}</h2>${nums(s.id, "views likes comments")}<div class="acts"><a class="btn" href="${page(v.id)}">Watch the full video</a><a class="btn line" href="https://www.youtube.com/shorts/${s.id}">Comment</a><button class="btn line close">Close</button></div></div>`;
  d.showModal();
});

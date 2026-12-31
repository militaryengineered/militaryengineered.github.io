/* The site moved to Cloudflare; the old address sends visitors to the same page there. */
const SITE = "https://militaryengineered.pages.dev/";
if (location.hostname.endsWith("github.io")) location.replace(SITE + location.pathname.slice(1) + location.search + location.hash);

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

/* Views, likes and comments come from stats.json, refreshed from YouTube every 3 hours (functions/stats.json.js on Cloudflare).
   Pages render first and the numbers fill in after; without them the site works as before. */
let STATS = { items: {} };
const statOf = id => STATS.items[id] || {};
const many = (n, word) => n.toLocaleString("en-US") + " " + word + (n === 1 ? "" : "s");
const tally = (id, keys = ["views", "likes"]) => keys.filter(k => statOf(id)[k] !== undefined).map(k => many(statOf(id)[k], k.slice(0, -1))).join(" · ");
const nums = (id, keys) => `<span class="small mute nums" data-n="${id}"${keys ? ` data-k="${keys}"` : ""}>${tally(id, keys?.split(" "))}</span>`;
const fillNums = () => document.querySelectorAll("[data-n]").forEach(e => e.textContent = tally(e.dataset.n, e.dataset.k?.split(" ")));
const getStats = u => fetch(u).then(r => r.ok ? r.json() : Promise.reject());
const statsReady = getStats("stats.json").then(s => { STATS = s; fillNums(); return true; }, () => false);

/* Share buttons: the phone's share sheet where there is one, otherwise copy the link */
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-share]");
  if (!b) return;
  const url = new URL(b.dataset.share, location.href).href, label = b.dataset.label ??= b.innerHTML;
  try {
    if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ title: b.dataset.title, url });
    else { await navigator.clipboard.writeText(url); b.textContent = "Link copied"; setTimeout(() => b.innerHTML = label, 2500); }
  } catch (err) { if (err.name !== "AbortError") prompt("Copy this link", url); }
});

/* YouTube button opens the channel; Share sends that video's own YouTube link */
const glyph = (d, s = 18) => `<svg viewBox="0 0 16 16" width="${s}" height="${s}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const shares = (url, title) => `<div class="share"><a href="${CHANNEL}" target="_blank" rel="noopener" aria-label="YouTube channel" title="YouTube channel">${glyph("M3.2 2.4h9.6A3.2 3.2 0 0 1 16 5.6v4.8a3.2 3.2 0 0 1-3.2 3.2H3.2A3.2 3.2 0 0 1 0 10.4V5.6a3.2 3.2 0 0 1 3.2-3.2zm3.2 2.7v5.8L11.3 8z", 24)}</a><button data-share="${esc(url)}" data-title="${esc(title)}" aria-label="Share or copy the link" title="Share or copy the link">${glyph("M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5")}</button></div>`;
const shareVideo = v => shares("https://www.youtube.com/watch?v=" + v.id, v.title);

const thumb = (id, alt = "") => `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const tall = id => `<img src="https://i.ytimg.com/vi/${id}/oar2.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const videoCard = (v, mark = esc) => `<a class="card" href="${page(v.id)}"><span class="shot">${thumb(v.id)}<time>${v.length}</time></span><h3>${mark(v.title)}</h3><span class="small mute">${day(v.date)}</span>${nums(v.id)}</a>`;
const shortCard = (s, mark = esc) => `<button class="short" data-short="${s.id}"><span class="shot">${tall(s.id)}<time>${clock(s.seconds)}</time></span><h3>${mark(s.title)}</h3>${nums(s.id)}</button>`;

const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 3h42v42H3z" fill="none" stroke="#d6d9dc" stroke-width="3"/><text x="24" y="28" text-anchor="middle" font-family="Roboto Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="20" fill="#d6d9dc">ME</text><path d="M12 35h24" stroke="#ffcf1f" stroke-width="3"/></svg>`;
const MAG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6"/></svg>`;
const machine = k => `<img src="img/${k}.webp" width="640" height="360" alt="">`;

{
  const here = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") + ".html", tab = new URLSearchParams(location.search).get("show");
  const nav = [["library.html?show=videos","Videos"],["library.html?show=shorts","Shorts"],["library.html?show=chapters","Chapters"],["about.html","About"],["support.html","Support"]];
  $("#top").innerHTML = `<div class="wrap"><a class="logo" href="index.html">${LOGO}Military Engineered</a><nav aria-label="Main">${nav.map(([h, n]) =>
    `<a href="${h}"${(here.startsWith("library") && h.includes("show=" + tab)) || h === here ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav><a class="btn" href="${SUBSCRIBE}">Subscribe</a></div>`;
  $("#foot").innerHTML = `<div class="wrap"><div><a class="logo" href="index.html">${LOGO}Military Engineered</a><p>Military tech, explained in 3D.<br>No hype, no politics, just the engineering.</p>${shares(SITE, "Military Engineered: war machines explained in 3D")}</div>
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
    <div class="in"><h2>${esc(s.title)}</h2>${nums(s.id, "views likes comments")}<div class="acts"><a class="btn" href="${page(v.id)}">Watch the full video</a><a class="btn line" href="https://www.youtube.com/shorts/${s.id}">Comment</a><button class="btn line close">Close</button></div>${shares("https://www.youtube.com/shorts/" + s.id, s.title)}</div>`;
  d.showModal();
});

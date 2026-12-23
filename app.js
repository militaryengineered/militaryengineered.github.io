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
  const url = new URL(b.dataset.share, location.href).href, label = b.dataset.label ??= b.innerHTML;
  try {
    if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ title: b.dataset.title, url });
    else { await navigator.clipboard.writeText(url); b.textContent = "Link copied"; setTimeout(() => b.innerHTML = label, 2500); }
  } catch (err) { if (err.name !== "AbortError") prompt("Copy this link", url); }
});

/* Coloured share buttons. A video shares its YouTube link, so the post shows that video's own title and picture. */
const NETS = [
  ["Facebook", "#4267b2", u => `https://www.facebook.com/sharer/sharer.php?u=${u}`, "M9.5 16V8.7h2.4l.36-2.85H9.5V4.03c0-.82.23-1.38 1.41-1.38h1.5V.1A20 20 0 0 0 10.22 0C8.05 0 6.56 1.33 6.56 3.76v2.1H4.1V8.7h2.46V16z"],
  ["X", "#000", (u, t) => `https://x.com/intent/post?url=${u}&text=${t}`, "M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"],
  ["LinkedIn", "#0077b5", u => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, "M4.943 13.394V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"],
  ["Pinterest", "#cb2027", (u, t, i) => `https://www.pinterest.com/pin/create/button/?url=${u}&media=${i}&description=${t}`, "M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0"],
];
const glyph = d => `<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const shares = (url, title, img) => `<div class="share" role="group" aria-label="Share">${NETS.map(([n, c, to, d]) =>
  `<a style="background:${c}" href="${esc(to(...[url, title, img].map(encodeURIComponent)))}" target="_blank" rel="noopener" aria-label="Share on ${n}" title="${n}">${glyph(d)}</a>`).join("")}<button data-share="${esc(url)}" data-title="${esc(title)}" aria-label="Share or copy the link" title="Share or copy the link">${glyph("M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5")}</button></div>`;
const big = id => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const shareVideo = v => shares("https://www.youtube.com/watch?v=" + v.id, v.title, big(v.id));

const thumb = (id, alt = "") => `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const tall = id => `<img src="https://i.ytimg.com/vi/${id}/oar2.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'">`;
const videoCard = (v, mark = esc) => `<a class="card" href="${page(v.id)}"><span class="shot">${thumb(v.id)}<time>${v.length}</time></span><h3>${mark(v.title)}</h3><span class="small mute">${day(v.date)}</span>${nums(v.id)}</a>`;
const shortCard = (s, mark = esc) => `<button class="short" data-short="${s.id}"><span class="shot">${tall(s.id)}<time>${clock(s.seconds)}</time></span><h3>${mark(s.title)}</h3>${nums(s.id)}</button>`;

const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 3h42v42H3z" fill="none" stroke="#d6d9dc" stroke-width="3"/><text x="24" y="28" text-anchor="middle" font-family="Roboto Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="20" fill="#d6d9dc">ME</text><path d="M12 35h24" stroke="#ffcf1f" stroke-width="3"/></svg>`;
const MAG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6 6"/></svg>`;
const machine = k => `<img src="img/${k}.webp" width="640" height="360" alt="">`;

{
  const here = location.pathname.split("/").pop() || "index.html", tab = new URLSearchParams(location.search).get("show");
  const nav = [["library.html?show=videos","Videos"],["library.html?show=shorts","Shorts"],["library.html?show=chapters","Chapters"],["about.html","About"],["support.html","Support"]];
  $("#top").innerHTML = `<div class="wrap"><a class="logo" href="index.html">${LOGO}Military Engineered</a><nav aria-label="Main">${nav.map(([h, n]) =>
    `<a href="${h}"${(here.startsWith("library") && h.includes("show=" + tab)) || h === here ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav><a class="btn" href="${SUBSCRIBE}">Subscribe</a></div>`;
  $("#foot").innerHTML = `<div class="wrap"><div><a class="logo" href="index.html">${LOGO}Military Engineered</a><p>Military tech, explained in 3D.<br>No hype, no politics, just the engineering.</p>${shares("https://militaryengineered.github.io/", "Military Engineered: war machines explained in 3D", big("z7O1cYZXCZA"))}</div>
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
    <div class="in"><h2>${esc(s.title)}</h2>${nums(s.id, "views likes comments")}<div class="acts"><a class="btn" href="${page(v.id)}">Watch the full video</a><a class="btn line" href="https://www.youtube.com/shorts/${s.id}">Comment</a><button class="btn line close">Close</button></div>${shares("https://www.youtube.com/shorts/" + s.id, s.title, `https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`)}</div>`;
  d.showModal();
});

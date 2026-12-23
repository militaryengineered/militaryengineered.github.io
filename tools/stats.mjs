/* Writes stats.json: views, likes and (with a key) comments for every video and Short.
   GitHub runs this every 3 hours, see .github/workflows/stats.yml.
   Without a key it reads YouTube's public feeds, which give views and likes only.
   With the repository secret YOUTUBE_API_KEY it also gets comments and subscribers. */
import { readFile, writeFile } from "node:fs/promises";

const CHANNEL_ID = "UC3KvywaVZlegH9OEqgUjPzg", LIST = CHANNEL_ID.slice(2);
const API = process.env.YOUTUBE_API_BASE || "https://www.googleapis.com/youtube/v3";
const KEY = process.env.YOUTUBE_API_KEY;
const old = await readFile("stats.json", "utf8").then(JSON.parse).catch(() => ({ items: {} }));

async function get(url, headers = {}) {
  for (let i = 1; ; i++) {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(20000) }).catch(e => ({ ok: false, status: e.message }));
    if (r.ok) return r;
    if (i === 4 || r.status === 400 || r.status === 403) throw Object.assign(new Error(`${new URL(url).pathname}: ${r.status}`), { status: r.status });
    await new Promise(ok => setTimeout(ok, i * 3000));
  }
}

/* Each feed holds 15 entries, so newest and most popular are both read. */
async function fromFeeds() {
  const items = { ...old.items };
  let found = 0;
  for (const kind of ["UULP", "UUPS", "UULF", "UUSH"]) {
    try {
      const xml = await (await get(`https://www.youtube.com/feeds/videos.xml?playlist_id=${kind}${LIST}`)).text();
      for (const e of xml.split("<entry>").slice(1)) {
        const id = e.match(/<yt:videoId>([\w-]{11})</)?.[1], views = e.match(/<media:statistics views="(\d+)"/)?.[1], likes = e.match(/<media:starRating count="(\d+)"/)?.[1];
        if (!id || !views) continue;
        items[id] = { ...items[id], views: +views, ...(likes && { likes: +likes }) };
        found++;
      }
    } catch (e) { console.warn("Feed skipped,", e.message); }
  }
  if (!found) throw new Error("No feed answered; stats.json left as it was.");
  return { ...old, items };
}

async function fromApi() {
  const api = async (path, q) => (await get(`${API}/${path}?${new URLSearchParams(q)}`, { "X-Goog-Api-Key": KEY })).json();
  const ids = [];
  for (let pageToken = ""; pageToken !== undefined;) {
    const r = await api("playlistItems", { part: "contentDetails", playlistId: "UU" + LIST, maxResults: 50, ...(pageToken && { pageToken }) });
    ids.push(...r.items.map(x => x.contentDetails.videoId));
    pageToken = r.nextPageToken;
  }
  const items = {}, num = (o, k, name) => o[k] === undefined ? {} : { [name]: +o[k] };
  for (let i = 0; i < ids.length; i += 50)
    for (const v of (await api("videos", { part: "statistics", id: ids.slice(i, i + 50).join(",") })).items)
      items[v.id] = { ...num(v.statistics, "viewCount", "views"), ...num(v.statistics, "likeCount", "likes"), ...num(v.statistics, "commentCount", "comments") };
  for (const [id, it] of Object.entries(items)) {
    if (!it.comments) continue;
    try {
      const r = await api("commentThreads", { part: "snippet,replies", videoId: id, order: "relevance", maxResults: 20, textFormat: "plainText" });
      const one = ({ id, snippet: s }) => ({ id, name: s.authorDisplayName, text: s.textDisplay, date: s.publishedAt.slice(0, 10), likes: s.likeCount });
      it.top = r.items.map(t => ({ ...one(t.snippet.topLevelComment), ...(t.replies && { replies: t.replies.comments.map(one).sort((a, b) => a.date.localeCompare(b.date)) }) }));
    } catch (e) { if (e.status !== 403) throw e; }
  }
  const c = (await api("channels", { part: "statistics", id: CHANNEL_ID })).items[0].statistics;
  return { items, ...(c.hiddenSubscriberCount ? {} : num(c, "subscriberCount", "subscribers")) };
}

let now;
if (KEY) now = await fromApi().catch(e => console.warn("YouTube API failed, using the feeds instead.", e.message));
now ??= await fromFeeds();
const same = ({ updated, ...x }) => JSON.stringify(x);
if (same(now) === same(old)) console.log("Nothing changed.");
else {
  await writeFile("stats.json", JSON.stringify({ ...now, updated: new Date().toISOString() }, null, 1) + "\n");
  console.log(`Saved numbers for ${Object.keys(now.items).length} videos and Shorts.`);
}

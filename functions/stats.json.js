/* Cloudflare runs this for /stats.json: views, likes, comments and subscribers, kept for 3 hours.
   With the secret YOUTUBE_API_KEY it asks YouTube itself. Without it, or if YouTube fails,
   it passes on the numbers the GitHub updater last saved. */
const CHANNEL_ID = "UC3KvywaVZlegH9OEqgUjPzg";
const BACKUP = "https://raw.githubusercontent.com/militaryengineered/militaryengineered.github.io/main/stats.json";

async function fromYouTube(key) {
  const api = async (path, q) => {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/${path}?${new URLSearchParams(q)}`, { headers: { "X-Goog-Api-Key": key } });
    if (!r.ok) throw Object.assign(new Error(`${path}: ${r.status}`), { status: r.status });
    return r.json();
  };
  const ids = [];
  for (let pageToken = ""; pageToken !== undefined;) {
    const r = await api("playlistItems", { part: "contentDetails", playlistId: "UU" + CHANNEL_ID.slice(2), maxResults: 50, ...(pageToken && { pageToken }) });
    ids.push(...r.items.map(x => x.contentDetails.videoId));
    pageToken = r.nextPageToken;
  }
  const items = {}, num = (o, k, name) => o[k] === undefined ? {} : { [name]: +o[k] };
  for (let i = 0; i < ids.length; i += 50)
    for (const v of (await api("videos", { part: "statistics", id: ids.slice(i, i + 50).join(",") })).items)
      items[v.id] = { ...num(v.statistics, "viewCount", "views"), ...num(v.statistics, "likeCount", "likes"), ...num(v.statistics, "commentCount", "comments") };
  /* Cloudflare's free plan allows 50 requests per run, so comments are read for the 40 newest that have any */
  await Promise.all(ids.filter(id => items[id]?.comments).slice(0, 40).map(async id => {
    try {
      const r = await api("commentThreads", { part: "snippet,replies", videoId: id, order: "relevance", maxResults: 20, textFormat: "plainText" });
      const one = ({ id, snippet: s }) => ({ id, name: s.authorDisplayName, text: s.textDisplay, date: s.publishedAt.slice(0, 10), likes: s.likeCount });
      items[id].top = r.items.map(t => ({ ...one(t.snippet.topLevelComment), ...(t.replies && { replies: t.replies.comments.map(one).sort((a, b) => a.date.localeCompare(b.date)) }) }));
    } catch (e) { if (e.status !== 403) throw e; }
  }));
  const c = (await api("channels", { part: "statistics", id: CHANNEL_ID })).items[0].statistics;
  return { items, ...(c.hiddenSubscriberCount ? {} : num(c, "subscriberCount", "subscribers")), updated: new Date().toISOString() };
}

export async function onRequestGet({ request, env, waitUntil }) {
  const slot = new Request(new URL("/stats.json", request.url)), kept = await caches.default.match(slot);
  if (kept) return kept;
  let body, from = "youtube", age = 10800;
  if (env.YOUTUBE_API_KEY) body = await fromYouTube(env.YOUTUBE_API_KEY).then(JSON.stringify, e => console.warn("YouTube failed:", e.message));
  if (!body) {
    const r = await fetch(BACKUP);
    if (!r.ok) return new Response("{}", { status: 502 });
    body = await r.text(); from = "github"; age = 900;
  }
  const res = new Response(body, { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=" + age, "X-Stats-From": from } });
  waitUntil(caches.default.put(slot, res.clone()));
  return res;
}

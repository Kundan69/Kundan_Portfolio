'use strict';
const crypto = require('crypto');

const KEY = 'portfolio:status';
const REDIS = process.env.UPSTASH_REDIS_REST_URL;
const RTOK = process.env.UPSTASH_REDIS_REST_TOKEN;
const PLATFORMS = ['YouTube', 'YouTube Music', 'Spotify', 'Music'];
const MANUAL_TTL_MS = 12 * 60 * 60 * 1000; // manual status expires after 12h so it never gets stuck
const MAX_FAILS = 5, WINDOW_S = 900;        // 5 wrong tokens per 15 minutes per IP

const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, '').slice(0, n);
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b)); // constant time, no length leak
const ipOf = (req) => clean(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || 'unknown', 64).trim();

async function tf(url, opts) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 4000);
  try { return await fetch(url, Object.assign({}, opts, { signal: c.signal })); } finally { clearTimeout(t); }
}
const rh = { Authorization: 'Bearer ' + RTOK };

async function rGet() {
  if (!REDIS) return null;
  try { const j = await (await tf(REDIS + '/get/' + KEY, { headers: rh })).json(); return j.result ? JSON.parse(j.result) : null; } catch (e) { return null; }
}
async function rSet(o) {
  if (!REDIS) throw new Error('no_store');
  const r = await tf(REDIS + '/set/' + KEY, { method: 'POST', headers: rh, body: JSON.stringify(o) });
  if (!r.ok) throw new Error('store_failed');
}

/* brute-force protection: Redis when configured, otherwise in-memory (per instance) */
const mem = new Map();
const rk = (ip) => 'rl:' + crypto.createHash('sha256').update(ip).digest('hex').slice(0, 24);
async function fails(ip) {
  const k = rk(ip);
  if (REDIS) { try { const j = await (await tf(REDIS + '/get/' + k, { headers: rh })).json(); return Number(j.result) || 0; } catch (e) { /* fall through */ } }
  const e = mem.get(k); return e && Date.now() - e.t < WINDOW_S * 1000 ? e.n : 0;
}
async function addFail(ip) {
  const k = rk(ip);
  if (REDIS) { try { const j = await (await tf(REDIS + '/incr/' + k, { headers: rh })).json(); if (Number(j.result) === 1) await tf(REDIS + '/expire/' + k + '/' + WINDOW_S, { headers: rh }); return; } catch (e) { /* fall through */ } }
  const now = Date.now(), e = mem.get(k);
  if (!e || now - e.t > WINDOW_S * 1000) mem.set(k, { n: 1, t: now }); else e.n++;
}

function send(res, code, obj, extra) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (extra) Object.keys(extra).forEach((h) => res.setHeader(h, extra[h]));
  res.end(JSON.stringify(obj));
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {}, { Allow: 'GET, POST, OPTIONS', 'Cache-Control': 'no-store' });
  if (req.method === 'POST') {
    const nostore = { 'Cache-Control': 'no-store' };
    const ip = ipOf(req);
    if ((await fails(ip)) >= MAX_FAILS) return send(res, 429, { error: 'too_many_attempts' }, Object.assign({ 'Retry-After': String(WINDOW_S) }, nostore));
    const admin = process.env.ADMIN_TOKEN || '';
    if (admin.length < 16 || !same(req.headers['x-admin-token'] || '', admin)) { await addFail(ip); return send(res, 401, { error: 'unauthorized' }, nostore); }
    if (!/application\/json/i.test(req.headers['content-type'] || '')) return send(res, 415, { error: 'json_only' }, nostore);
    if (Number(req.headers['content-length'] || 0) > 4096) return send(res, 413, { error: 'too_large' }, nostore);
    let b;
    try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); } catch (e) { return send(res, 400, { error: 'bad_json' }, nostore); }
    if (!b || typeof b !== 'object' || Array.isArray(b)) return send(res, 400, { error: 'bad_json' }, nostore);
    if (b.check === true) return send(res, 200, { ok: true }, nostore); // lets the admin page verify the token before showing the form
    const url = clean(b.url, 300);
    const o = { mode: b.mode === 'auto' ? 'auto' : 'manual', online: b.online === true, platform: PLATFORMS.includes(b.platform) ? b.platform : 'Music', title: clean(b.title, 120), artist: clean(b.artist, 120), url: /^https:\/\//.test(url) ? url : '', updated: Date.now() };
    try { await rSet(o); } catch (e) { return send(res, 500, { error: 'store_not_configured' }, nostore); }
    return send(res, 200, { ok: true }, nostore);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method_not_allowed' }, { Allow: 'GET, POST, OPTIONS' });
  const manual = await rGet();
  const live = manual && manual.mode === 'manual' && Date.now() - Number(manual.updated || 0) < MANUAL_TTL_MS;
  let out = live ? { online: !!manual.online, platform: clean(manual.platform, 20), title: clean(manual.title, 120), artist: clean(manual.artist, 120), url: clean(manual.url, 300), source: 'manual' } : null;
  if (!out) out = { online: false, platform: 'Music', title: 'Not playing right now', artist: '', url: '', source: 'none' };
  send(res, 200, out, { 'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30' });
};
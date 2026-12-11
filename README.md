# Kundan Kumar Thakur: Portfolio (Case File)

Static site + ek chhota serverless API (`/api/status`) jo "Current state" section ko real banata hai.

## 1. Apni images daalo
`assets/README.txt` padho. Sirf file rakhne se site apne aap use kar legi
(`assets/me.jpg`, `assets/og.jpg`, `assets/projects/deeptrust.jpg`, `smart-delivery.jpg`, `jarvis.jpg`).
File nahi hogi to built-in illustration dikhegi.

## 2. Deploy (Vercel, free)
1. Folder ko GitHub repo me push karo.
2. vercel.com -> Add New Project -> repo import karo (framework: "Other", build command khali).
3. Settings -> Environment Variables me ye daalo, phir Redeploy karo:
   - `ADMIN_TOKEN`  : koi lamba random password (min 8 char)
   - `LASTFM_USER`, `LASTFM_API_KEY` : auto "now playing" ke liye (neeche dekho)
   - `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` : manual status save karne ke liye
     (Vercel Marketplace -> Upstash Redis, free plan)

## 3. Current state kaise kaam karta hai
- **Auto (phone se connect):** last.fm par free account banao, api key lo (last.fm/api).
  Fir apna music app Last.fm se jodo:
  - Spotify: Last.fm Settings -> Applications -> Spotify connect.
  - YouTube Music: laptop par "Web Scrobbler" browser extension; Android phone par "Pano Scrobbler" app.
  Jaise hi gaana chalega, site par "Online + Now playing" dikhega. Band hone par "Offline + Last played".
- **Manual:** `https://TUMHARA-SITE/admin` kholo, token daalo, mode "Manual" chuno, status aur title save karo.
  Wapas auto karne ke liye mode "Auto" save karo.
- Agar kuch set nahi hai to site "Offline, Not playing right now" dikhati hai (kuch toota nahi).

## 4. Local test
`npx vercel dev` (API ke saath) ya sirf `index.html` browser me kholo (status offline dikhega).

## 5. Baad me badalna
Naam, projects, links `index.html` aur `app.js` (P object) me hain. Contact email `index.html` me.

## 6. Features (v2)
- Command palette: `Ctrl/Cmd + K` ya `/` dabao, kahin bhi jump karo (pages, case files, resume, email, GitHub).
- Night shift: nav me "Night" button, cursor ke saath flashlight chalti hai. Choice yaad rehti hai.
- Evidence filters (All, AI, Full stack, Frontend), case file me Previous/Next aur arrow keys.
- "Connect the dots": skill dabao, dekho kis project me use hui (sirf resume ke hisaab se).
- Resume download (`assets/Kundan_Kumar_Thakur_Resume.pdf`), copy-email button, scroll progress line.
- "Stamp: HIRE ME" (palette me type karo "hire") fun animation.
- SEO: JSON-LD, meta tags, 404 page, manifest + icons, security headers (`vercel.json`).
- Deploy ke baad `index.html` me `og:image` ko apne domain ke poore link se badlo, aur chaho to sitemap.xml banao.

## 7. Phone se "Current state" connect karna (step by step)
**Sabse aasan (5 min): Spotify + Last.fm**
1. last.fm par free account banao (naya username yaad rakho).
2. Last.fm -> Settings -> Applications -> Spotify -> Connect. (Spotify phone par chale ya laptop par, scrobble ho jata hai.)
3. last.fm/api -> "Create an API account" -> API key copy karo.
4. Vercel -> Project -> Settings -> Environment Variables: `LASTFM_USER` (tumhara username), `LASTFM_API_KEY`, `ADMIN_TOKEN` -> Redeploy.
5. Gaana chalao. 30 second me site par "Online + Now playing" dikhega.

**YouTube Music ke liye**
- Android phone: Pano Scrobbler app install karo, Last.fm se login, notification access allow karo. Phir YouTube Music ka gaana Last.fm me jata hai.
- Laptop: Web Scrobbler browser extension (Last.fm se login).
- iPhone par YouTube Music ke liye koi pakka tareeka mujhe nahi pata; wahan manual mode (neeche) ya Spotify use karo.

**Manual (kisi bhi phone se):** `https://TUMHARA-SITE/admin` kholo -> token -> Mode "Manual" -> Online, platform, title, link -> Save. "Auto" par wapas aane ke liye mode "Auto" save karo. Manual save ke liye Upstash Redis variables bhi chahiye (section 2).

## 8. UPDATE: Last.fm API key ab paid hai (Dec 2026)
Last.fm ne 1 Dec 2026 se NAYI API key ke liye Pro maanga hai. Isliye free raasta: **ListenBrainz**.
1. listenbrainz.org par free account banao (MusicBrainz login).
2. Settings me "Connect services" se Spotify jodo; ya Web Scrobbler / Pano Scrobbler me ListenBrainz chuno (token Settings me milta hai).
3. Vercel env me `LISTENBRAINZ_USER=tumhara-username` daalo, Redeploy.
Site pehle manual status dekhti hai, phir ListenBrainz, phir Last.fm (agar key ho).

## 9. Discord se Current state (phone se connect, free, koi backend nahi)
Ye sabse aasan raasta hai. Discord tumhara status (Online, Idle, Do not disturb, Offline), Spotify ka gaana, aur jo game khel rahe ho wo dikhata hai. Phone par Discord app khula ho to wahi status site par aata hai.
1. Discord -> User Settings -> Advanced -> Developer Mode ON.
2. Apni profile par right-click (phone par long-press) -> "Copy User ID".
3. Lanyard server join karo: https://discord.gg/UrXF2cfJ7F (server me bane rehna, leave mat karna, warna status band).
4. Spotify dikhana ho to Discord -> Settings -> Connections -> Spotify jodo aur "Display Spotify as your status" ON karo.
5. `app.js` me `const DISCORD_ID='';` ke andar apna ID paste karo, phir `git push` / redeploy.
Test: browser me `https://api.lanyard.rest/v1/users/TUMHARA_ID` kholo, `"success": true` aana chahiye.
Dhyan: ye sabko dikhta hai tum Discord par kya sun/khel rahe ho. Chhupane ke liye Discord status "Invisible" rakho (Offline dikhega), ya Settings -> Activity Privacy se activity band karo.
Priority: manual (/admin) > Discord > ListenBrainz/Last.fm > Offline. YouTube Music Discord par nahi dikhta; uske liye ListenBrainz ya manual use karo.

## 10. Security (kya kya laga hai aur tumhe kya karna hai)
Laga hua:
- Strict CSP + HSTS + X-Frame-Options + nosniff + COOP + Permissions-Policy (`vercel.json`). Sirf apni files aur Google Fonts / Lanyard / Spotify-Discord images allowed.
- API: sirf GET/POST, 4 KB body limit, JSON-only, sab fields sanitize + length limit, URL sirf https, platform whitelist.
- Admin token: constant-time compare, minimum 16 characters, 5 galat try ke baad 15 minute ka lock (429). Manual status 12 ghante me expire.
- Koi database / login / user input server par nahi, zero npm dependencies. Contact form sirf mailto hai.
- Bahar se aane wala data (gaane ka naam, image URL) sirf `textContent` ya allow-listed host se lagta hai.
Tumhe karna hai:
1. GitHub, Vercel, Discord, Upstash par 2FA ON karo; sabka password alag aur lamba rakho.
2. `ADMIN_TOKEN` kam se kam 16 random characters ka rakho. Kabhi GitHub par mat daalo. Leak ho to Vercel me badal ke Redeploy.
3. Vercel -> Settings -> Deployment Protection ON rakho (preview links public nahi honge). GitHub repo me Dependabot + Secret scanning ON karo.
4. Deploy ke baad browser me F12 -> Console dekho. "Refused to load..." likha aaye to CSP kisi cheez ko rok raha hai, wo line mujhe bhejo.
5. https://securityheaders.com aur https://observatory.mozilla.org par apni site scan karo.
Sach: "100% secure" kuch nahi hota. Ye site ka attack surface bahut chhota rakhta hai, par asli khatra aksar leaked password / hacked account hota hai.

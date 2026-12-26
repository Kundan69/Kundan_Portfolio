# Kundan Kumar Thakur: Portfolio ("Case File")

A single-page portfolio themed as a detective case file: a cork board, polaroid project cards and a live "Current state" panel. It is a static website plus one small serverless function. There is no database, no login and no npm dependency.

**Live site:** https://kundan-portfolio-jet.vercel.app

## Features

- One scrollable page with six sections (Home, Evidence, Profile, Report, Now, Contact). The navbar scrolls to a section and highlights the one you are reading.
- Internship certificate (preview image and PDF) in the Report section.
- Case-file popups for each project, with previous/next navigation and keyboard arrows.
- Evidence filters (All, AI, Full stack, Frontend) and a "Connect the dots" skill-to-project explorer.
- Command palette: press `Ctrl/Cmd + K` or `/` to jump anywhere (pages, projects, resume, email, GitHub).
- Night shift mode with a flashlight that follows the cursor or finger. The choice is remembered.
- Live status from Discord (through Lanyard): online/idle/do-not-disturb/offline, Spotify track and games.
- Optional manual status override from a private control page.
- Resume download, copy-email button, scroll progress line, mobile bottom tab bar.
- SEO and PWA basics: meta tags, JSON-LD, manifest and icons, custom 404 page.
- Security headers, including a strict Content Security Policy (see the Security section).

## Project structure

```
index.html              page markup and all sections
styles.css              all styles
config.js               your Discord ID (the only setting)
app.js                  routing, popups, command palette, status logic
labs.js                 status island, chat, draggable board, skill tree, sound, cat
api/status.js           serverless function for /api/status
control-XXXXXXXXXX.html private status control page (secret file name)
control-XXXXXXXXXX.js   script for the control page
404.html                "Case not found" page
vercel.json             security headers and clean URLs
.vercelignore           files that must not be deployed (README, env example)
manifest.webmanifest    PWA manifest
robots.txt              crawler rules
.well-known/security.txt  security contact
assets/                 images, resume PDF and icons
```

## Customising

- **Text, projects and links:** edit `index.html` and the `P` object in `app.js`.
- **Images:** put files in `assets/` using these names (webp, jpg or png all work):
  `me.jpg`, `og.jpg`, and in `assets/projects/`: `deeptrust`, `smart-delivery`, `jarvis`,
  `cyberpeace-global`, `cyber-challenge`. If a file is missing, a built-in illustration is shown.
- **Resume:** replace `assets/Kundan_Kumar_Thakur_Resume.pdf`.
- **Share image:** in `index.html`, set `og:image` to the full URL of your deployed `og.jpg`.

## Run locally

Requires Node.js 18 or newer.

```bash
# static pages only (the status panel will show "Offline")
npx serve .

# pages and the API together
npx vercel dev
```

Open http://localhost:3000. On Windows CMD, copy the env example with `copy .env.example .env`.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. On vercel.com choose **Add New, Project**, import the repository, set the framework to **Other** and leave the build command empty.
3. Add the environment variables below, then redeploy.

Or deploy from the terminal:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

A new environment variable only takes effect after a new deployment.

### Environment variables

| Name | Required | Purpose |
|---|---|---|
| `ADMIN_TOKEN` | For the control page | Long random password (at least 16 characters). |
| `UPSTASH_REDIS_REST_URL` | For manual status | Upstash Redis REST URL (free plan is enough). |
| `UPSTASH_REDIS_REST_TOKEN` | For manual status | Upstash Redis REST token. |

Generate a strong token with:

```bash
node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
```

The site works without any variables. The status panel then relies on Discord only.

## Live status ("Current state")

The status shown on the Now page comes from these sources, in this order:

1. **Manual override**, set on the private control page (expires after 12 hours).
2. **Discord**, read through the free Lanyard API.
3. Otherwise: "Offline, not playing right now".

### Connect Discord

1. In Discord, open Settings, Advanced and turn on **Developer Mode**.
2. Open your own profile and choose **Copy User ID**.
3. Join the Lanyard server and stay in it: https://discord.gg/UrXF2cfJ7F
4. For Spotify: Settings, Connections, connect Spotify and enable **Display Spotify as your status**.
5. Open `config.js` and set your ID: `window.KKT={discordId:'YOUR_ID'};`
6. Redeploy.

Check it in a browser: `https://api.lanyard.rest/v1/users/YOUR_ID` should return `"success": true`.

### Known limitations

- Lanyard can only report what Discord shares. In testing, Spotify was reported when Discord was open in a desktop or web client, but not when only the phone app was online. This comes from Discord, not from the site.
- YouTube and YouTube Music are not shown by Discord on any device.
- Discord on a phone goes idle or offline shortly after you leave the app.
- Your Discord activity is visible to every visitor. To hide it, set your Discord status to Invisible or restrict activity in Discord's privacy settings.

### Manual control page

The control page lets you set Online/Offline, platform, title, artist and link by hand, for example from your phone. It lives at a secret file name (`control-XXXXXXXXXX.html`). Do not publish that name, and do not write it in any public file. It shows only a lock screen until the server accepts your `ADMIN_TOKEN`. Saving needs the Upstash variables above.

## Security

Included:

- Content Security Policy, HSTS, `X-Frame-Options`, `nosniff`, COOP and Permissions-Policy (in `vercel.json`). Only the site's own files, Google Fonts, Lanyard and the Spotify and Discord image hosts are allowed.
- API: only `GET` and `POST`, 4 KB body limit, JSON only, every field sanitised and length-limited, links must be `https`, platform names are whitelisted.
- Admin token: constant-time comparison, at least 16 characters, and a 15-minute lock after 5 wrong attempts (the lock is only reliable with Upstash configured).
- No cookies, accounts or user data are stored. The contact form only opens your email app.
- Data shown from outside sources is written as plain text, or loaded only from allow-listed hosts.

Your checklist:

1. Turn on two-factor authentication for GitHub, Vercel, Discord and Upstash.
2. Keep `ADMIN_TOKEN` secret and never commit `.env`. If it leaks, change it in Vercel and redeploy.
3. Keep Vercel Deployment Protection on, and enable Dependabot and secret scanning on the GitHub repository.
4. After deploying, open the browser console. A message starting with "Refused to load" means the Content Security Policy blocked something.
5. Scan the live site with securityheaders.com, observatory.mozilla.org and ssllabs.com/ssltest.

No website is perfectly secure. This setup keeps the attack surface small, but leaked passwords and hijacked accounts remain the biggest risk.

## Troubleshooting

| Problem | What to check |
|---|---|
| Status always shows Offline | `DISCORD_ID` is set in `app.js`, you are still in the Lanyard server, and the Lanyard URL returns `"success": true`. |
| Lanyard says `user_not_monitored` | Join the Lanyard server with the same account as the ID, or the ID is wrong. |
| Link preview shows no image | `og:image` must be a full `https://` URL of the deployed `og.jpg`. Add `?v=2` to the link to bypass the cache. |
| Control page says "Wrong token" | The value must exactly match `ADMIN_TOKEN` in Vercel, and the site must be redeployed after changing it. |
| "Could not save" in the control page | The two Upstash variables are missing. |
| New environment variable has no effect | Redeploy with `npx vercel --prod`. |

## Credits

Built by Kundan Kumar Thakur. Fonts: Special Elite, Caveat (Google Fonts). Presence data: Lanyard.
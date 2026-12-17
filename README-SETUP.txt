LICH WEBSITE — UPDATED BUILD
============================

FILES
- index.html: complete site pages
- style.css: original futuristic visual identity and responsive styling
- script.js: navigation, Arabic/English, starfield, Supabase Auth UI and AI endpoint UI
- digital-world.js: interactive 3D single-player Digital World prototype
- mind-challenge.js: playable five-question Mind Challenge
- config.js: Supabase and AI endpoint placeholders
- assets/lich-logo.png: original LICH logo artwork (preserved)

RUN LOCALLY
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Start Live Server from index.html (recommended), or serve the folder through a local web server.
4. Internet is required for Google Fonts, Three.js, and Supabase client CDN.

WHAT WORKS
- Main website pages and animated starfield / nebula design.
- Arabic and English language toggle.
- Experience contains three separate sections: Digital World, Games, Mind Challenge.
- Digital World: a single-player 3D exploration prototype with movement, camera drag, portal interaction and mobile controls. It is not multiplayer yet.
- Games: browser game category links open their original platforms; Free Fire and PUBG Mobile link to their official websites and do not run inside this website.
- Mind Challenge: five-question interactive quiz with scoring.

NOT YET CONNECTED
- Supabase account functions require your own Supabase project URL and anon/public key in config.js. Keep secret/service-role keys out of browser files.
- LICH AI needs a secure server endpoint at /api/chat. Do not place an AI provider secret key in frontend files.
- Digital World multiplayer, live chat, persistent avatars and user accounts are future development, not implemented in this prototype.

Keep a backup of your previous folder before replacing it.

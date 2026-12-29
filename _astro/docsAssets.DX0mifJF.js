var e=`/`.replace(/\/?$/,`/`);function t(t){return`${e}${t.replace(/^\/+/,``)}`}var n=t(`avatars/zombie-bot.webp`),r=t(`avatars/zombie-bot-banner.webp`),i=`attachment://zombie-bot.webp`,a=`ZombieBot is a next-generation Discord bot combining AI-powered security, advanced moderation and server management.

🛡️ Z-Shield AI & AntiScam
⚙️ Automod & Anti-Raid
📊 Web Dashboard
🔍 OCR, QR & Image Analysis
🍯 Honeypot Trap Network

Website: https://www.zombiebot.pl/
GitHub: https://github.com/THEzombiePL`;function o(e){return{displayName:`ZombieBot`,username:`zombiebot`,tag:`ZombieBot#2266`,avatar:n,bannerImage:r,bannerColor:`#0c1829`,bot:!0,verified:!0,botBadgeLabel:`APP`,supportsCommands:!0,status:`online`,bio:a,memberSince:`Jul 11, 2020`,activity:{header:`Watching`,text:`/help`},actionLabel:`+ Add App`,onActionClick:e?.onActionClick??(()=>{typeof window<`u`&&window.open(`https://www.zombiebot.pl/`,`_blank`,`noopener,noreferrer`)}),...e?.guildTag!==void 0&&{guildTag:e.guildTag},...e?.onMessageSubmit!==void 0&&{onMessageSubmit:e.onMessageSubmit,messagePlaceholder:`Message @ZombieBot`},roles:[{name:`Z-Shield AI`,color:`#22d3ee`},{name:`APP`,color:`#5865f2`}]}}var s={"attachment://zombie-bot.webp":`avatars/zombie-bot.webp`,"attachment://alex.svg":`avatars/alex.svg`,"attachment://taylor.svg":`avatars/taylor.svg`,"attachment://sam.svg":`avatars/sam.svg`,"attachment://media-card.svg":`avatars/media-card.svg`};function c(e,n){let r=s[e];return r?t(r):n}export{c as a,t as i,i as n,o as r,n as t};
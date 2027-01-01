// Draws every animated SVG in assets/. No dependencies: `node build.mjs`.
// With GITHUB_TOKEN set it refreshes src/stats.json first; the workflow does that once a day.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(dirname(fileURLToPath(import.meta.url)));
mkdirSync("assets", { recursive: true });
const LOGIN = "Divyansh89-dutta";
const BLACK = "#08090B", NAVY = "#111B2C", GOLD = "#FFCC29", WHITE = "#F5F2EA", SAGE = "#B7C9A4", BLUE = "#8fb3e8", ORANGE = "#ff9d5c", LILAC = "#d8a8ff", MUTED = "#b6bcc6";

const b64 = (f) => readFileSync(`src/${f}`).toString("base64");
const pic = (f) => `data:image/webp;base64,${b64(f)}`;
const font = (name, f) => `@font-face{font-family:${name};src:url(data:font/woff2;base64,${b64(f)}) format("woff2")}`;
const FONTS = { d: font("D", "display.woff2"), b: font("B", "body.woff2"), s: font("S", "script.woff2") };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const n1 = (v) => +v.toFixed(1);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); // same picture on every build, so git only sees real changes

/** Base styles show the finished picture; motion is added on top, so "reduce motion" leaves a complete still. */
function save(name, w, h, title, body, css = "", fonts = "db", round = 24) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>${[...fonts].map((f) => FONTS[f]).join("")}
.d{font-family:D,Impact,sans-serif;font-weight:900;text-transform:uppercase}.b{font-family:B,system-ui,sans-serif;font-weight:600}.s{font-family:S,cursive}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.mo{display:none}}</style><defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="${round}"/></clipPath><radialGradient id="glow"><stop offset="0" stop-color="${GOLD}" stop-opacity=".9"/><stop offset=".3" stop-color="${GOLD}" stop-opacity=".3"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#frame)">${body}</g></svg>`;
  writeFileSync(`assets/${name}.svg`, svg);
  console.log(name.padEnd(12), Math.round(svg.length / 1024) + " KB");
}
const sky = (w, h, n) => Array.from({ length: n }, () => `<circle class="st" cx="${n1(rnd() * w)}" cy="${n1(rnd() * h)}" r="${n1(0.8 + rnd() * 1.4)}" fill="${rnd() > 0.5 ? GOLD : WHITE}" style="animation-delay:${n1(-rnd() * 4)}s"/>`).join("");
const SKY = `.st{opacity:.55;animation:st 4s ease-in-out infinite}@keyframes st{50%{opacity:.08}}`;

// ---------------------------------------------------------------- hero
{
  const shard = ([x, y, s, c, t]) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="fl" style="animation-duration:${t}s;animation-delay:${-t / 3}s"><path d="M0-26 24 16-22 20Z" fill="${c}"/><path d="M0-26 24 16 4 4Z" fill="#fff" opacity=".35"/><path d="M0-26 4 4-22 20Z" fill="#000" opacity=".25"/></g></g>`;
  const sand = (id, d) => `<filter id="${id}" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" values="340;150;0" keyTimes="0;.45;1" dur="${d}s" fill="freeze" calcMode="spline" keySplines=".2 .7 .3 1;.3 0 .2 1"/></feDisplacementMap></filter>`;
  save("hero", 1200, 620, "Divyansh Duttaroy, full stack software engineer. I don't just write code, I build experiences.", `
<defs><radialGradient id="bg" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#22385f"/><stop offset="1" stop-color="${BLACK}"/></radialGradient>
<linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BLACK}" stop-opacity="0"/><stop offset="1" stop-color="${BLACK}"/></linearGradient>
<linearGradient id="shine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="260" y2="60"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-400 0;-400 0;1400 0" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></linearGradient>${sand("a", 1.9)}${sand("c", 2.4)}</defs>
<rect width="1200" height="620" fill="${BLACK}"/><rect width="1200" height="620" fill="url(#bg)" class="br"/>${sky(1200, 420, 46)}
<text class="d" x="600" y="276" text-anchor="middle" font-size="304" textLength="1116" lengthAdjust="spacingAndGlyphs" fill="${WHITE}" filter="url(#a)">Divyansh</text>
${[[150, 500, 1, GOLD, 9], [1060, 500, 1.2, WHITE, 11], [330, 312, 0.7, WHITE, 8], [960, 92, 0.8, GOLD, 10]].map(shard).join("")}
<g class="up"><ellipse cx="600" cy="420" rx="330" ry="250" fill="url(#glow)" opacity=".28" class="br"/><image href="${pic("portrait.webp")}" x="325" y="82" width="550" height="550"/></g>
<rect y="470" width="1200" height="150" fill="url(#foot)"/>
<text class="d" x="600" y="596" text-anchor="middle" font-size="190" textLength="640" lengthAdjust="spacingAndGlyphs" fill="${GOLD}" filter="url(#c)">Duttaroy</text>
<text class="d mo" x="600" y="596" text-anchor="middle" font-size="190" textLength="640" lengthAdjust="spacingAndGlyphs" fill="url(#shine)">Duttaroy</text>
<g class="in"><text class="b" x="44" y="376" font-size="29" fill="${WHITE}">I don’t just write code.</text><text class="s" x="44" y="430" font-size="46" fill="${GOLD}">I build experiences.</text></g>
<g class="in"><text class="b" x="1156" y="376" text-anchor="end" font-size="29" fill="${WHITE}">Full Stack Engineer</text><text class="b" x="1156" y="416" text-anchor="end" font-size="25" fill="${MUTED}">Bhopal, India</text></g>
${[[200, 210, 1.1, GOLD, 12], [985, 575, 0.9, GOLD, 9], [70, 575, 0.8, WHITE, 10]].map(shard).join("")}`,
  `${SKY}.fl{transform-box:fill-box;transform-origin:center;animation:fl 9s ease-in-out infinite}@keyframes fl{0%,100%{transform:translateY(-14px) rotate(-20deg)}50%{transform:translateY(16px) rotate(70deg)}}
.up{animation:up 1.5s .3s cubic-bezier(.2,.8,.2,1) both}@keyframes up{from{transform:translateY(560px)}}.in{animation:in 1s 1.5s ease-out both}@keyframes in{from{opacity:0;transform:translateY(24px)}}.br{animation:br 6s ease-in-out infinite}@keyframes br{50%{opacity:.6}}`, "dbs");
}

// ---------------------------------------------------------------- tech marquee
{
  const rows = [
    [["React", "Next.js", "TypeScript", "JavaScript", "Redux", "React Query", "Tailwind CSS", "Sass", "Bootstrap", "GSAP", "Three.js", "WebGL"], GOLD, BLACK, 1, 46],
    [["Node.js", "Express", "FastAPI", "Socket.io", "JWT", "MongoDB", "Redis", "Firebase", "AWS", "Google Cloud", "Cloudflare", "Vercel", "Netlify", "Render"], NAVY, WHITE, -1, 54],
    [["Java", "C", "HTML5", "CSS3", "Git", "GitHub", "Figma", "Blender", "Canva", "Vite", "Webpack"], SAGE, BLACK, 1, 40],
  ];
  const body = rows.map(([items, bg, ink, dir, t], i) => {
    const line = items.join("   •   ") + "   •   ", W = Math.round(line.length * 29), y = i * 96;
    const copy = (x) => `<text class="d" x="${x}" y="${y + 69}" font-size="64" fill="${ink}" textLength="${W}" xml:space="preserve">${esc(line)}</text>`;
    return `<rect y="${y}" width="1200" height="97" fill="${bg}"/><g style="animation:m${i} ${t}s linear infinite">${copy(0)}${copy(W)}</g><style>@keyframes m${i}{from{transform:translateX(${dir > 0 ? 0 : -W}px)}to{transform:translateX(${dir > 0 ? -W : 0}px)}}</style>`;
  }).join("");
  save("stack", 1200, 288, "Tech stack: " + rows.flatMap((r) => r[0]).join(", "), body, "", "d");
}

// ---------------------------------------------------------------- everything connects
{
  const N = { react: ["React", "Re", GOLD, -4.6, 1.9], next: ["Next.js", "Nx", GOLD, -4.9, 0], ts: ["TypeScript", "Ts", GOLD, -4.6, -1.9], rest: ["REST APIs", "Ra", WHITE, -1.9, 1.3], ws: ["WebSockets", "Ws", WHITE, -1.9, -1.3], auth: ["Auth & security", "Au", ORANGE, 0.1, 2.7], express: ["Express", "Ex", WHITE, 0.3, 0.75], node: ["Node.js", "No", WHITE, 0.3, -0.95], ai: ["AI integrations", "Ai", LILAC, 2.5, -2.55], mongo: ["MongoDB", "Mo", SAGE, 3.1, 1.75], pg: ["PostgreSQL", "Pg", SAGE, 3.3, -0.35], docker: ["Docker", "Dk", BLUE, -0.9, -3.1], aws: ["AWS", "Aw", BLUE, 5.1, 0.75] };
  const C = "react-rest next-rest ts-next ts-react react-ws next-ws rest-express ws-node rest-auth auth-express express-node node-mongo node-pg node-ai docker-node mongo-aws pg-aws docker-aws".split(" ").map((c) => c.split("-"));
  const at = (id) => [n1(594 + N[id][3] * 102), n1(412 - N[id][4] * 84)];
  const cables = C.map(([a, b], i) => {
    const [x1, y1] = at(a), [x2, y2] = at(b), flat = Math.abs(x2 - x1) > 90, k = (x2 - x1) * 0.5;
    const d = flat ? `M${x1} ${y1}C${n1(x1 + k)} ${n1(y1 + 26)} ${n1(x2 - k)} ${n1(y2 + 26)} ${x2} ${y2}` : `M${x1} ${y1}C${x1 - 58} ${n1(y1 + (y2 - y1) * 0.3)} ${x2 - 58} ${n1(y2 - (y2 - y1) * 0.3)} ${x2} ${y2}`;
    return `<path id="k${i}" d="${d}" fill="none" stroke="#33405a" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${N[a][2]}" stroke-width="2.5" stroke-opacity=".55"/><path class="ru mo" pathLength="100" d="${d}" fill="none" stroke="${N[a][2]}" stroke-width="6" stroke-linecap="round" style="animation-delay:${n1(-i * 0.37)}s"/><circle class="mo" r="6" fill="#fff"><animateMotion dur="2.6s" begin="${n1(-i * 0.37)}s" repeatCount="indefinite"><mpath href="#k${i}"/></animateMotion></circle>`;
  }).join("");
  const nodes = Object.keys(N).map((id) => {
    const [name, sym, c] = N[id], [x, y] = at(id), w = name.length * 13 + 24;
    return `<g transform="translate(${x} ${y})"><circle class="ri mo" r="30" fill="none" stroke="${c}" stroke-width="3" style="animation-delay:${n1((x - 80) / 320)}s"/><circle r="31" fill="${c}"/><circle r="31" fill="url(#ball)"/><text class="d" y="11" text-anchor="middle" font-size="31" style="text-transform:none" fill="${BLACK}">${sym}</text><rect x="${-w / 2}" y="40" width="${w}" height="33" rx="9" fill="${BLACK}" opacity=".85"/><text class="b" y="64" text-anchor="middle" font-size="23" fill="${WHITE}">${esc(name)}</text></g>`;
  }).join("");
  save("connects", 1200, 760, "Everything connects: " + Object.values(N).map((v) => v[0]).join(", "), `
<defs><radialGradient id="ball" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient><radialGradient id="bg"><stop offset="0" stop-color="#1b2c4b"/><stop offset="1" stop-color="${BLACK}"/></radialGradient></defs>
<rect width="1200" height="760" fill="${BLACK}"/><ellipse cx="600" cy="430" rx="720" ry="430" fill="url(#bg)"/>${sky(1200, 760, 40)}
<text class="d" x="44" y="118" font-size="104" fill="${WHITE}">Everything</text><text class="s" x="516" y="122" font-size="84" fill="${GOLD}">connects</text>${cables}${nodes}`,
  `${SKY}.ru{stroke-dasharray:9 91;animation:ru 2.6s linear infinite}@keyframes ru{from{stroke-dashoffset:109}to{stroke-dashoffset:9}}.ri{animation:ri 5s ease-out infinite both}@keyframes ri{0%{transform:scale(1);opacity:1}28%,100%{transform:scale(2.3);opacity:0}}`, "dbs");
}

// ---------------------------------------------------------------- the road so far
{
  const stops = [
    ["2022", "Radharaman Institute", "B.Tech, Computer Science, Bhopal", ["Data structures, databases,", "distributed systems and cloud."]],
    ["2025", "Sheryians Coding School", "Web Development Mentor, MERN", ["15+ technical sessions on architecture,", "REST design and API security."]],
    ["Wins", "Winner and finalist", "Backend Competition, Code For Bharat S2", ["Won the backend competition. Finalist", "from 1,000+ applicants nationally."]],
    ["Intern", "TeamLease Regtech", "React Intern, Frontend & Data Systems", ["40% better client efficiency, 60% fewer", "ingestion errors."]],
    ["Builds", "Three products", "Designed, built and documented", ["Dentwise, Team Chat and Video Meet:", "SaaS, messaging and live video."]],
    ["Now", "IWIN Infotech", "Associate Software Engineer, MERN", ["500+ accounts secured, fraud detection", "and a live LLM feature."]],
  ];
  const T = 27, step = 100 / stops.length, VX = 470, VY = 262;
  const far = (inner, n, t, cls) => Array.from({ length: n }, (_, i) => `<g transform="translate(${VX} ${VY})"><g class="${cls}" style="animation-duration:${t}s;animation-delay:${n1(-t + (i * t) / n)}s">${inner}</g></g>`).join("");
  const palm = (s) => `<g transform="translate(${s * 900} 0) scale(${s} 1)"><path d="M0 330C10 180 0 60 30-120" stroke="#1a2740" stroke-width="26" fill="none"/>${[-165, -130, -95, -50, -15, 15].map((a) => `<path transform="translate(30 -120) rotate(${a})" d="M0 0Q90-50 190 20Q90-10 0 0" fill="#1f3152"/>`).join("")}</g>`;
  const gate = `<path d="M-560 360V-40A560 400 0 0 1 560-40V360" fill="none" stroke="${GOLD}" stroke-width="20"/>`;
  const text = stops.map(([, org, role, lines], i) => `<g class="sp${i === stops.length - 1 ? " last" : ""}" style="animation-delay:${n1((i * T) / stops.length)}s"><text class="d" x="44" y="400" font-size="${Math.min(74, Math.floor(1400 / org.length))}" fill="${WHITE}">${esc(org)}</text><text class="b" x="44" y="444" font-size="27" fill="${GOLD}">${esc(role)}</text>${lines.map((l, k) => `<text class="b" x="44" y="${490 + k * 36}" font-size="27" fill="${WHITE}">${esc(l)}</text>`).join("")}</g>`).join("");
  const X = (i) => 62 + i * 108;
  save("road", 1200, 660, "The road so far. " + stops.map((s) => `${s[1]}: ${s[2]}`).join(". "), `
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${BLACK}"/><stop offset="1" stop-color="#1d3157"/></linearGradient><linearGradient id="tar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2232"/><stop offset="1" stop-color="#3a3a3c"/></linearGradient><linearGradient id="softg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".3" stop-color="#fff"/></linearGradient><mask id="soft"><rect y="262" width="860" height="398" fill="url(#softg)"/></mask><linearGradient id="dark"><stop offset="0" stop-color="${BLACK}" stop-opacity=".93"/><stop offset=".62" stop-color="${BLACK}" stop-opacity=".72"/><stop offset="1" stop-color="${BLACK}" stop-opacity="0"/></linearGradient></defs>
<rect width="1200" height="660" fill="url(#sky)"/>${sky(1200, 240, 50)}<rect y="${VY}" width="1200" height="400" fill="#0b111c"/><ellipse cx="${VX}" cy="${VY}" rx="420" ry="90" fill="url(#glow)" opacity=".35"/>
<path d="M${VX - 8} ${VY}H${VX + 8}L1290 660H-350Z" fill="url(#tar)"/><path d="M${VX - 8} ${VY}L-350 660M${VX + 8} ${VY}L1290 660" stroke="${GOLD}" stroke-width="7"/>
${far(palm(-1) + palm(1), 4, 7, "fa")}${far(gate, 2, 7, "fa")}${far(`<path d="M-22 190H22L32 320H-32Z" fill="${WHITE}"/>`, 7, 3.5, "fa")}
<rect y="262" width="860" height="398" fill="url(#dark)" mask="url(#soft)"/>
<text class="d" x="44" y="150" font-size="136" fill="${WHITE}">The road</text><text class="s" x="130" y="238" font-size="104" fill="${GOLD}">so far</text>
<g class="id"><image href="${pic("rider.webp")}" x="610" y="96" width="596" height="579"/><circle class="he" cx="697" cy="316" r="120" fill="url(#glow)"/></g>
${text}<path d="M${X(0)} 592H${X(5)}" stroke="#59606d" stroke-width="4"/><path class="go" d="M${X(0)} 592H${X(5)}" stroke="${GOLD}" stroke-width="5" pathLength="100"/>
${stops.map((s, i) => `<circle cx="${X(i)}" cy="592" r="9" fill="${BLACK}" stroke="${WHITE}" stroke-width="4"/><circle class="sp${i === 5 ? " last" : ""}" style="animation-delay:${n1((i * T) / 6)}s" cx="${X(i)}" cy="592" r="12" fill="${GOLD}"/><text class="b" x="${X(i)}" y="634" text-anchor="middle" font-size="23" fill="${WHITE}">${s[0]}</text>`).join("")}`,
  `${SKY}.fa{transform:scale(.3);animation:fa 7s cubic-bezier(.72,0,.95,.45) infinite}@keyframes fa{from{transform:scale(.008)}to{transform:scale(1.7)}}
.sp{opacity:0;animation:sp ${T}s infinite both}.last{opacity:1}@keyframes sp{0%{opacity:0;transform:translateY(18px)}2%,${n1(step - 1.5)}%{opacity:1;transform:none}${n1(step)}%,100%{opacity:0;transform:none}}
.go{stroke-dasharray:100;animation:go ${T}s linear infinite}@keyframes go{from{stroke-dashoffset:100}${n1(step * 5)}%,to{stroke-dashoffset:0}}.id{animation:id .28s ease-in-out infinite alternate}@keyframes id{to{transform:translateY(1.6px)}}.he{animation:he 2.4s ease-in-out infinite}@keyframes he{50%{opacity:.55}}`, "dbs");
}

// ---------------------------------------------------------------- projects
{
  const chat = [["A", "Build is green. Shipping threads."], ["M", "One note on the retry logic."], ["", "Fixed. Messages replay in order."], ["A", "Merging."]].map(([who, t], i) => {
    const w = t.length * 11.6 + 44, x = who ? 74 : 636 - w, y = 74 + i * 76;
    return `<g class="ms" style="animation-delay:${n1(i * 0.9)}s">${who ? `<circle cx="42" cy="${y + 27}" r="22" fill="#41536f"/><text class="b" x="42" y="${y + 35}" text-anchor="middle" font-size="22" fill="${WHITE}">${who}</text>` : ""}<rect x="${n1(x)}" y="${y}" width="${n1(w)}" height="54" rx="20" fill="${who ? "#2c3c57" : GOLD}"/><text class="b" x="${n1(x + 22)}" y="${y + 35}" font-size="22" fill="${who ? WHITE : BLACK}">${esc(t)}</text></g>`;
  }).join("");
  const P = [
    ["dentwise", "Dentwise", "AI-powered dental booking", ["Three-step booking, subscriptions, an", "admin dashboard and a voice agent."], [["200+", "accounts"], ["0", "security breaches"]], "Next.js · PostgreSQL · Prisma · Vapi AI", NAVY, WHITE, GOLD, ["dentwise.webp", "dentwise-steps.webp", "dentwise-answers.webp", "dentwise-pricing.webp"], "dentwise-henna.vercel.app"],
    ["teamchat", "Team Chat", "Slack-style messaging", ["Channels, threads, polls and calls, plus", "a Socket.io chat built from scratch."], [["<100ms", "message latency"], ["100+", "concurrent users"]], "React · Node.js · MongoDB · Socket.io", SAGE, BLACK, NAVY, null, "Concept visual, not a screenshot"],
    ["videomeet", "Video Meet", "Live video conferencing", ["Instant and scheduled meetings, personal", "rooms, join by link and recordings."], [["WebRTC", "through Stream"]], "Next.js · TypeScript · Stream · Clerk", WHITE, BLACK, "#d99a00", ["yoom-signin.webp"], "full-stack-zoom-clone.vercel.app"],
  ];
  for (const [file, name, kind, lines, metrics, tech, bg, ink, big, shots, bar] of P) {
    const view = shots ? shots.map((s, i) => `<image href="${pic(s)}" y="44" width="680" height="425" class="${shots.length > 1 ? "sh" : ""}${i ? "" : " one"}" style="animation-delay:${i * 3.5}s"/>`).join("") : chat;
    save(file, 1200, 600, `${name}: ${kind}. ${lines.join(" ")} ${tech}`, `<rect width="1200" height="600" fill="${bg}"/>
<text class="d" x="36" y="222" font-size="258" textLength="1128" lengthAdjust="spacingAndGlyphs" fill="${big}">${name}</text>
<g class="br"><rect x="44" y="140" width="680" height="490" rx="14" fill="#000" opacity=".35" transform="translate(0 16)"/><svg x="44" y="140" width="680" height="469" viewBox="0 0 680 469"><defs><clipPath id="win"><rect width="680" height="500" rx="14"/></clipPath></defs><g clip-path="url(#win)"><rect width="680" height="469" fill="#14171d"/>${view}<rect width="680" height="44" fill="#14171d"/><circle cx="24" cy="22" r="6" fill="#ff6b5e"/><circle cx="44" cy="22" r="6" fill="${GOLD}"/><circle cx="64" cy="22" r="6" fill="#7fc97a"/><text class="b" x="660" y="29" text-anchor="end" font-size="19" fill="${MUTED}">${esc(bar)}</text><path class="gl mo" d="M-260 0h150L-260 469h-150Z" fill="#fff" opacity=".13"/></g></svg></g>
<g fill="${ink}"><text class="b" x="764" y="286" font-size="28">${kind}</text>${lines.map((l, i) => `<text class="b" x="764" y="${326 + i * 31}" font-size="21.5" opacity=".85">${esc(l)}</text>`).join("")}${metrics.map(([v, l], i) => `<g transform="translate(${764 + i * 206} 0)"><text class="d" y="450" font-size="62" style="text-transform:none">${esc(v)}</text><text class="b" y="482" font-size="20">${l}</text></g>`).join("")}<text class="b" x="764" y="548" font-size="21.5">${tech}</text></g>`,
    `.br{animation:bo 7s ease-in-out infinite}@keyframes bo{50%{transform:translateY(-9px)}}.gl{animation:gl 7s ease-in-out infinite}@keyframes gl{0%,40%{transform:none}75%,100%{transform:translateX(1200px)}}
.sh{opacity:0;animation:sh 14s infinite}.one{opacity:1}@keyframes sh{0%{opacity:0;transform:translateY(40px)}5%,25%{opacity:1;transform:none}30%,100%{opacity:0;transform:none}}.ms{animation:ms 9s infinite both}@keyframes ms{0%{opacity:0;transform:translateY(26px)}5%,60%{opacity:1;transform:none}66%,100%{opacity:0;transform:none}}`);
  }
}

// ---------------------------------------------------------------- live GitHub numbers
const Q = `{user(login:"${LOGIN}"){createdAt followers{totalCount} all:repositories(ownerAffiliations:OWNER,privacy:PUBLIC){totalCount} repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){nodes{languages(first:8,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}} contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount weekday}}}}}}`;
if (process.env.GITHUB_TOKEN) {
  const res = await fetch("https://api.github.com/graphql", { method: "POST", headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, "user-agent": "profile-readme" }, body: JSON.stringify({ query: Q }) });
  const u = (await res.json()).data?.user;
  if (!u) throw new Error(`GitHub API answered ${res.status} without user data`); // keep yesterday's pictures
  const size = {};
  for (const r of u.repositories.nodes) for (const e of r.languages.edges) size[e.node.name] = (size[e.node.name] ?? 0) + e.size;
  const sum = Object.values(size).reduce((a, b) => a + b, 0) || 1;
  const cal = u.contributionsCollection.contributionCalendar;
  writeFileSync("src/stats.json", JSON.stringify({ since: u.createdAt.slice(0, 4), followers: u.followers.totalCount, repos: u.all.totalCount, total: cal.totalContributions, languages: Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => [k, +((v / sum) * 100).toFixed(1)]), weeks: cal.weeks.map((w) => { const d = Array(7).fill(-1); w.contributionDays.forEach((x) => (d[x.weekday] = x.contributionCount)); return d; }) }));
}
if (existsSync("src/stats.json")) {
  const S = JSON.parse(readFileSync("src/stats.json", "utf8"));
  const figures = [[S.total, "contributions, last year"], [S.repos, "public repositories"], [S.followers, "followers"], [S.since, "on GitHub since"]];
  const tint = [GOLD, SAGE, BLUE, ORANGE, LILAC]; let x = 44;
  const bars = S.languages.map(([l, v], i) => { const w = (v / S.languages.reduce((a, b) => a + b[1], 0)) * 1112, r = `<rect x="${n1(x)}" y="258" width="${n1(Math.max(4, w - 5))}" height="34" rx="6" fill="${tint[i]}"/><g transform="translate(${44 + i * 224} 342)"><circle cx="9" cy="-8" r="9" fill="${tint[i]}"/><text class="b" x="28" font-size="24" fill="${WHITE}">${esc(l)} ${Math.round(v)}%</text></g>`; x += w; return r; }).join("");
  save("stats", 1200, 384, `${figures.map(([v, l]) => `${l}: ${v}`).join(", ")}. Languages: ${S.languages.map((l) => l.join(" ")).join("%, ")}%`, `<rect width="1200" height="384" fill="${NAVY}"/>
${figures.map(([v, l], i) => `<g transform="translate(${44 + i * 280} 0)"><text class="d" y="150" font-size="128" fill="${i % 2 ? SAGE : GOLD}">${v}</text><text class="b" y="192" font-size="23" fill="${WHITE}">${l}</text></g>`).join("")}${bars}<path class="gl mo" d="M-200 258h110l-20 34h-110Z" fill="#fff" opacity=".55"/>`,
  `.gl{animation:gl 4.5s ease-in-out infinite}@keyframes gl{to{transform:translateX(1500px)}}`);

  // the game from the portfolio, played on the real contribution graph: the ship collects every active day
  const G = 21, X0 = (1200 - S.weeks.length * G) / 2 + 9, Y0 = 176, day = [];
  const cells = S.weeks.flatMap((w, i) => w.map((c, k) => ({ x: n1(X0 + i * G), y: Y0 + k * G, c, i, k }))).filter((d) => d.c >= 0);
  S.weeks.forEach((_, i) => day.push(...cells.filter((d) => d.i === i && d.c).sort((a, b) => (i % 2 ? b.k - a.k : a.k - b.k))));
  const pts = [{ x: -60, y: Y0 + 63 }, ...day, { x: 1260, y: Y0 + 63 }], at = [0];
  for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const len = at.at(-1), dur = Math.round(Math.min(40, Math.max(14, len / 130))), path = "M" + pts.map((p) => `${p.x} ${p.y}`).join("L"), top = Math.max(1, ...day.map((d) => d.c));
  const hue = (c) => (c > top * 0.6 ? "#fff3c4" : c > top * 0.25 ? GOLD : c > 1 ? "#c99a12" : "#8a6c14");
  save("rush", 1200, 372, `Gravity Rush on my contribution graph: ${S.total} contributions in the last year`, `<rect width="1200" height="372" fill="${BLACK}"/>${sky(1200, 372, 40)}
<text class="d" x="44" y="112" font-size="92" fill="${WHITE}">Gravity <tspan fill="${GOLD}">Rush</tspan></text><text class="b" x="1156" y="84" text-anchor="end" font-size="24" fill="${WHITE}">One ship, ${S.total} contributions.</text><text class="b" x="1156" y="116" text-anchor="end" font-size="24" fill="${MUTED}">Every gold cell is a day I shipped.</text>
${cells.map((d) => `<rect x="${n1(d.x - 8.5)}" y="${d.y - 8.5}" width="17" height="17" rx="4" fill="#1a2233"/>`).join("")}
${day.map((d, i) => { const f = Math.min(0.96, at[i + 1] / len); return `<rect x="${n1(d.x - 8.5)}" y="${d.y - 8.5}" width="17" height="17" rx="4" fill="${hue(d.c)}"><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;${f.toFixed(4)};${(f + 0.004).toFixed(4)};.985;1" dur="${dur}s" repeatCount="indefinite"/></rect>`; }).join("")}
<path class="mo" d="${path}" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round" stroke-opacity=".75" pathLength="1000" stroke-dasharray="26 1100"><animate attributeName="stroke-dashoffset" values="26;-974" dur="${dur}s" repeatCount="indefinite"/></path>
<g class="mo"><circle r="34" fill="url(#glow)" opacity=".8"/><path d="M21 0-13 13-6 0-13-13Z" fill="${WHITE}" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/><animateMotion path="${path}" dur="${dur}s" rotate="auto" repeatCount="indefinite"/></g>`, SKY);
}

// ---------------------------------------------------------------- finale
{
  const strand = (o, r0 = 168) => "M" + Array.from({ length: 121 }, (_, k) => { const a = (k / 120) * Math.PI * 2, r = r0 + Math.cos(a * 3 + o) * 40; return `${n1(Math.cos(a * 2) * r)} ${n1(Math.sin(a * 2) * r)}`; }).join("L") + "Z";
  const knot = [GOLD, WHITE, SAGE].map((c, i) => { const d = strand((i * Math.PI * 2) / 3); return `<path d="${d}" fill="none" stroke="#39435a" stroke-width="${i ? 7 : 10}"/><path d="${d}" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="${i ? 3 : 5}"/><path class="ru mo" pathLength="100" d="${d}" fill="none" stroke="${c}" stroke-width="${i ? 7 : 10}" stroke-linecap="round" style="animation-duration:${5 + i}s"/>`; }).join("");
  const dust = Array.from({ length: 46 }, () => { const a = rnd() * 6.283, r = 190 + rnd() * 170; return `<circle class="du" r="${n1(1.5 + rnd() * 2.5)}" fill="${GOLD}" style="--x:${n1(Math.cos(a) * r)}px;--y:${n1(Math.sin(a) * r)}px;animation-delay:${n1(-rnd() * 5)}s"/>`; }).join("");
  save("finale", 1200, 520, "Good things start with a connection.", `<defs><radialGradient id="bg"><stop offset="0" stop-color="#223a66"/><stop offset="1" stop-color="${BLACK}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="520" fill="${BLACK}"/><circle cx="930" cy="260" r="420" fill="url(#bg)"/>${sky(1200, 520, 34)}
<text class="d" font-size="146" fill="${WHITE}"><tspan x="44" y="196">Good things</tspan><tspan x="44" y="320">start with a</tspan><tspan x="44" y="444" fill="${GOLD}">connection.</tspan></text>
<g transform="translate(968 260) scale(.86)"><circle r="170" fill="url(#glow)" opacity=".3" class="pu"/><g class="sp">${knot}</g>${dust}<text class="d" y="48" text-anchor="middle" font-size="136" fill="${GOLD}">DD</text></g>`,
  `${SKY}.ru{stroke-dasharray:6 19;animation:ru 5s linear infinite}@keyframes ru{to{stroke-dashoffset:-100}}.sp{animation:sp 40s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.pu{animation:pu 3s ease-in-out infinite}@keyframes pu{50%{opacity:.7}}
.du{opacity:0;animation:du 5s ease-in infinite}@keyframes du{0%{transform:translate(var(--x),var(--y));opacity:0}30%{opacity:.9}100%{transform:none;opacity:0}}`);
}

// ---------------------------------------------------------------- buttons
[["portfolio", "See it live", GOLD, BLACK], ["email", "Email me", NAVY, WHITE], ["linkedin", "LinkedIn", NAVY, WHITE], ["resume", "Résumé", NAVY, WHITE]].forEach(([f, t, bg, ink], i) =>
  save(`btn-${f}`, 260, 76, t, `<rect width="260" height="76" fill="${bg}"/><rect x="2" y="2" width="256" height="72" rx="36" fill="none" stroke="${GOLD}" stroke-width="4"/><path class="gl mo" d="M-90 0h50L-70 76h-50Z" fill="#fff" opacity="${i ? 0.18 : 0.6}"/><text class="b" x="130" y="48" text-anchor="middle" font-size="29" fill="${ink}">${t}</text>`, `.gl{animation:gl 4s ${i * 0.3}s ease-in-out infinite}@keyframes gl{45%,to{transform:translateX(400px)}}`, "b", 38));

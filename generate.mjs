// Generates a single "2026 Wrapped" SVG (layout modelled on the reference) from contrib.json + langs.json.
import fs from "node:fs";
const U = "RivaelManurung", YEAR = 2026, REPOS = 86;
const rd = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url)));
const cal = rd("./contrib.json").data.user.contributionsCollection.contributionCalendar;
const langs = rd("./langs.json");
const days = cal.weeks.flatMap((w) => w.contributionDays);

const mt = Array(12).fill(0), dow = Array(7).fill(0), activeSun = { n: 0 };
let best = 0, run = 0;
for (const d of days) {
  const dt = new Date(d.date + "T00:00:00Z");
  mt[dt.getUTCMonth()] += d.contributionCount;
  dow[dt.getUTCDay()] += d.contributionCount;
  if (dt.getUTCDay() === 0 && d.contributionCount) activeSun.n++;
  run = d.contributionCount ? run + 1 : 0;
  best = Math.max(best, run);
}
// current streak: count back from the last day (skip today if still empty)
let cur = 0, i = days.length - 1;
if (!days[i].contributionCount) i--;
for (; i >= 0 && days[i].contributionCount; i--) cur++;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const bm = mt.indexOf(Math.max(...mt)), bd = dow.indexOf(Math.max(...dow));

const INK = "#0f0a0a", LIME = "#d4f53c", PINK = "#ff6fae", BLUE = "#2b2bff", PURPLE = "#b9a4ff", ORANGE = "#ff6a2b";
const SANS = "'Helvetica Neue',Arial,sans-serif", MONO = "'SFMono-Regular',Menlo,Consolas,monospace";

const lab = (x, y, t, c) => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="2" fill="${c}" opacity=".7">${t}</text>`;
const big = (x, y, t, c, s = 84) => `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${s}" font-weight="900" letter-spacing="-2" fill="${c}">${t}</text>`;
const sub = (x, y, t, c, s = 17) => `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${s}" fill="${c}">${t}</text>`;
const box = (x, y, w, h, bg) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${bg}"/>`;

const W = 900, H = 880;
let s = `<rect width="${W}" height="${H}" rx="22" fill="${INK}"/>`;
const kf = [0,1,2,3,4].map(k => `@keyframes p${k}{0%,${k*20}%{transform:scaleX(0)}${(k+1)*20}%,100%{transform:scaleX(1)}}`).join("");
s += `<style>
.g{transform-box:fill-box}
.in{opacity:0;animation:in .7s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.bar{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);animation:grow .8s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes grow{to{transform:scaleY(1)}}
.lang{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(0);animation:wide 1.2s cubic-bezier(.2,.8,.2,1) 1.6s forwards}
@keyframes wide{to{transform:scaleX(1)}}
.seg{transform-box:fill-box;transform-origin:0 50%;animation:linear 15s infinite}
.fl1{transform-box:fill-box;transform-origin:center;animation:f1 6s ease-in-out infinite}
.fl2{transform-box:fill-box;transform-origin:center;animation:f2 7s ease-in-out infinite}
.fl3{transform-box:fill-box;transform-origin:center;animation:f3 5s ease-in-out infinite}
@keyframes f1{50%{transform:translateY(-10px) scale(1.03)}}
@keyframes f2{50%{transform:translateY(8px) rotate(8deg)}}
@keyframes f3{50%{transform:translate(-6px,-8px) rotate(-6deg)}}
.tw{transform-box:fill-box;transform-origin:center;animation:tw 2.4s ease-in-out infinite}
@keyframes tw{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(.6) rotate(45deg);opacity:.5}}
${kf}
@media (prefers-reduced-motion:reduce){*{animation:none!important;opacity:1!important;transform:none!important}}
</style>`;
// story-progress segments
for (let k = 0; k < 5; k++) s += `<rect x="${24 + k * 174}" y="22" width="162" height="4" rx="2" fill="#f5efe6" opacity=".25"/><rect class="seg" style="animation-name:p${k}" x="${24 + k * 174}" y="22" width="162" height="4" rx="2" fill="#f5efe6"/>`;
// shapes
s += `<g class="fl1"><circle cx="745" cy="160" r="84" fill="${LIME}"/></g><g class="fl2"><rect x="650" y="180" width="94" height="94" rx="18" fill="${BLUE}" transform="rotate(-14 697 227)"/></g><g class="fl3"><path d="M795 182 Q868 182 868 255 L795 255 Q765 218 795 182Z" fill="${PINK}"/></g><path class="tw" d="M830 108 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z" fill="#fff"/>`;
// header
s += `<text x="48" y="78" font-family="${MONO}" font-size="13" font-weight="700" letter-spacing="3" fill="#f5efe6">GITHUB WRAPPED · @${U.toUpperCase()}</text>`;
s += `<text x="46" y="152" font-family="${SANS}" font-size="70" font-weight="900" letter-spacing="-2" fill="#fff">Rivael's</text>`;
s += `<text x="46" y="226" font-family="${SANS}" font-size="70" font-weight="900" letter-spacing="-2" fill="#fff">${YEAR} Wrapped</text>`;
s += sub(48, 268, "Backend-focused full-stack developer. Go · Next.js · PostgreSQL.", "#f5efe6", 19);
s += `<rect x="48" y="296" width="804" height="2" fill="#f5efe6" opacity=".25"/>`;

// row 1
const y1 = 318;
s += '<g class="in" style="animation-delay:0.2s">';
s += box(20, y1, 520, 200, LIME) + lab(44, y1 + 36, "CONTRIBUTIONS", "#000") + big(44, y1 + 120, String(cal.totalContributions), "#000") + sub(44, y1 + 176, `sepanjang ${YEAR}`, "#000");
const mx = Math.max(...mt);
mt.forEach((v, k) => {
  const bh = Math.max(4, (v / mx) * 70), bx = 290 + k * 20;
  s += `<rect class="bar" style="animation-delay:${0.7 + k * 0.06}s" x="${bx}" y="${y1 + 150 - bh}" width="12" height="${bh}" rx="2" fill="#000" opacity="${k === bm ? 1 : 0.4}"/>`;
  s += `<text x="${bx + 6}" y="${y1 + 172}" text-anchor="middle" font-family="${MONO}" font-size="9" fill="#000" opacity=".6">${"JFMAMJJASOND"[k]}</text>`;
});
s += "</g>"; s += '<g class="in" style="animation-delay:0.4s">';
s += box(560, y1, 320, 200, PINK) + lab(584, y1 + 36, "LONGEST STREAK", "#000") + big(584, y1 + 120, String(best), "#000") + sub(584, y1 + 148, "days in a row", "#000", 19) + lab(584, y1 + 180, `CURRENT STREAK: ${cur} ${cur === 1 ? "DAY" : "DAYS"}`, "#000");

s += "</g>";
// row 2
const y2 = y1 + 220;
s += '<g class="in" style="animation-delay:0.6s">';
s += box(20, y2, 280, 200, PURPLE) + lab(44, y2 + 36, "BEST MONTH", "#000") + big(44, y2 + 120, MONTHS[bm], "#000", 64) + lab(44, y2 + 176, `${mt[bm]} CONTRIBUTIONS`, "#000");
s += "</g>"; s += '<g class="in" style="animation-delay:0.8s">';
s += box(320, y2, 280, 200, ORANGE) + lab(344, y2 + 36, "BEST DAY", "#000") + big(344, y2 + 120, DOW[bd], "#000", 64) + lab(344, y2 + 176, `${activeSun.n} ACTIVE SUNDAYS`, "#000");
s += "</g>"; s += '<g class="in" style="animation-delay:1s">';
s += box(620, y2, 260, 200, BLUE) + lab(644, y2 + 36, "REPOSITORIES", "#fff");
s += `<path d="M836 ${y2 + 24} l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" fill="#fff"/>`;
const total = langs.reduce((a, b) => a + b.n, 0), repoCount = REPOS;
s += big(644, y2 + 120, String(repoCount), "#fff") + lab(644, y2 + 176, "PUBLIC REPOS", "#fff");

s += "</g>";
// languages bar
const y3 = y2 + 220;
s += `<text x="24" y="${y3 + 20}" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="2" fill="#f5efe6" opacity=".7">TOP LANGUAGES</text>`;
const cols = [LIME, PINK, BLUE, PURPLE, ORANGE, "#f2b705", "#f5efe6"];
let bx = 24; const bw = 852;
const clipId = "lb";
s += `<clipPath id="${clipId}"><rect x="24" y="${y3 + 34}" width="${bw}" height="16" rx="8"/></clipPath><g class="lang" clip-path="url(#${clipId})">`;
langs.slice(0, 7).forEach((l, k) => { const w = (l.n / total) * bw; s += `<rect x="${bx}" y="${y3 + 34}" width="${w}" height="16" fill="${cols[k]}"/>`; bx += w; });
s += `</g>`;
let lx = 24;
langs.slice(0, 5).forEach((l, k) => {
  const t = `${l.l} ${Math.round((l.n / total) * 100)}%`;
  s += `<circle cx="${lx + 6}" cy="${y3 + 78}" r="6" fill="${cols[k]}"/><text x="${lx + 20}" y="${y3 + 83}" font-family="${SANS}" font-size="15" fill="#f5efe6">${t}</text>`;
  lx += 20 + t.length * 9 + 24;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${U} ${YEAR} Wrapped"><title>${U} ${YEAR} Wrapped</title>${s}</svg>`;
fs.mkdirSync(new URL("./assets/", import.meta.url), { recursive: true });
fs.writeFileSync(new URL("./assets/wrapped.svg", import.meta.url), svg);
console.log({ total: cal.totalContributions, best, cur, bm: MONTHS[bm], bd: DOW[bd], sundays: activeSun.n, langs });

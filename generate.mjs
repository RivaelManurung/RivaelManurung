// Generates Toba-styled "Wrapped" SVG cards from contrib.json (GraphQL contributionCalendar).
import fs from "node:fs";
const user = "RivaelManurung";
const year = 2026;
const cal = JSON.parse(fs.readFileSync(new URL("./contrib.json", import.meta.url))).data.user
  .contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays);

const monthTotals = Array(12).fill(0), dow = Array(7).fill(0);
let best = 0, run = 0;
for (const d of days) {
  const dt = new Date(d.date + "T00:00:00Z");
  monthTotals[dt.getUTCMonth()] += d.contributionCount;
  dow[dt.getUTCDay()] += d.contributionCount;
  run = d.contributionCount ? run + 1 : 0;
  best = Math.max(best, run);
}
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const bm = monthTotals.indexOf(Math.max(...monthTotals));
const bd = dow.indexOf(Math.max(...dow));

const INK = "#120c0b", RED = "#c1121f", GOLD = "#f2b705", LIME = "#d4f53c", PINK = "#ff6fae",
  BLUE = "#2b2bff", PURPLE = "#b9a4ff", ORANGE = "#ff6a2b";
const SANS = "'Helvetica Neue',Arial,sans-serif", MONO = "'SFMono-Regular',Menlo,Consolas,monospace";

// Ulos-inspired band: repeating diamonds (red / gold / white) on black, like a woven border.
function ulosBand(x, y, w, h = 18) {
  const cell = h, n = Math.ceil(w / cell);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000"/>`;
  for (let i = 0; i < n; i++) {
    const cx = x + i * cell + cell / 2, cy = y + h / 2, r = h / 2 - 2;
    const col = i % 3 === 0 ? RED : i % 3 === 1 ? GOLD : "#f5efe6";
    s += `<path d="M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z" fill="${col}"/>`;
    s += `<path d="M${cx} ${cy - r / 2}L${cx + r / 2} ${cy}L${cx} ${cy + r / 2}L${cx - r / 2} ${cy}Z" fill="#000"/>`;
  }
  return `<g clip-path="url(#clip${Math.round(y)})"><clipPath id="clip${Math.round(y)}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>${s}</g>`;
}

const wrap = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>`;

// ---------- hero ----------
const hero = wrap(900, 330, `
<rect width="900" height="330" rx="22" fill="${INK}"/>
${ulosBand(0, 0, 900)}
${ulosBand(0, 312, 900)}
<circle cx="740" cy="150" r="82" fill="${LIME}"/>
<rect x="650" y="170" width="92" height="92" rx="18" fill="${BLUE}" transform="rotate(-14 696 216)"/>
<path d="M790 170 Q860 170 860 240 L790 240 Q760 205 790 170Z" fill="${PINK}"/>
<path d="M700 60 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z" fill="#fff"/>
<text x="48" y="78" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="3" fill="${GOLD}">HORAS · ${year} WRAPPED · @${user.toUpperCase()}</text>
<text x="46" y="152" font-family="${SANS}" font-size="64" font-weight="900" fill="#f5efe6">Rivael H.</text>
<text x="46" y="222" font-family="${SANS}" font-size="64" font-weight="900" fill="${LIME}">${year} Wrapped</text>
<text x="48" y="262" font-family="${SANS}" font-size="20" fill="#f5efe6">Backend-focused full-stack · Go × Next.js · Anak Toba</text>
<text x="48" y="290" font-family="${MONO}" font-size="13" fill="#a99f94">Manurung · Sumatera Utara · Danau Toba</text>
`, `${user} ${year} Wrapped`);

// ---------- wrapped cards ----------
function card(x, y, w, h, bg, fg, label, big, sub, rx = 20) {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${bg}"/>
<text x="${x + 24}" y="${y + 36}" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="2" fill="${fg}" opacity=".75">${label}</text>
<text x="${x + 24}" y="${y + h - 62}" font-family="${SANS}" font-size="${big.length > 4 ? 66 : 84}" font-weight="900" fill="${fg}">${big}</text>
<text x="${x + 24}" y="${y + h - 26}" font-family="${SANS}" font-size="17" fill="${fg}">${sub}</text></g>`;
}
// sparkline of monthly totals inside the contributions card
const maxM = Math.max(...monthTotals);
const bars = monthTotals.map((v, i) => {
  const bh = Math.max(4, (v / maxM) * 46);
  return `<rect x="${280 + i * 14}" y="${112 - bh}" width="9" height="${bh}" rx="2" fill="${i === bm ? "#000" : "#00000055"}"/>`;
}).join("");

const wrapped = wrap(900, 470, `
<rect width="900" height="470" rx="22" fill="${INK}"/>
${card(20, 20, 470, 200, LIME, "#000", "CONTRIBUTIONS", String(cal.totalContributions), `sepanjang ${year}`)}
${bars}
${card(510, 20, 370, 200, PINK, "#000", "LONGEST STREAK", String(best), "hari berturut-turut")}
${card(20, 240, 280, 210, PURPLE, "#000", "BEST MONTH", MONTHS[bm], `${monthTotals[bm]} kontribusi`)}
${card(320, 240, 280, 210, ORANGE, "#000", "BEST DAY", DOW[bd], `${dow[bd]} kontribusi, paling rajin`)}
${card(620, 240, 260, 210, BLUE, "#fff", "REPOSITORIES", "86", "proyek, mayoritas TypeScript")}
<path d="M846 262 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" fill="#fff"/>
`, `${year} GitHub stats`);

// ---------- stack ----------
const chips = [["TypeScript", BLUE, "#fff"], ["Next.js", "#f5efe6", "#000"], ["Go", LIME, "#000"], ["PostgreSQL", PURPLE, "#000"],
  ["Flutter", PINK, "#000"], ["Laravel", ORANGE, "#000"], ["Node.js", GOLD, "#000"], ["Docker", RED, "#fff"]];
let cx = 28, cy = 60, chipSvg = "";
for (const [t, bg, fg] of chips) {
  const w = t.length * 12 + 40;
  if (cx + w > 872) { cx = 28; cy += 58; }
  chipSvg += `<rect x="${cx}" y="${cy}" width="${w}" height="42" rx="21" fill="${bg}"/><text x="${cx + w / 2}" y="${cy + 27}" text-anchor="middle" font-family="${SANS}" font-size="18" font-weight="800" fill="${fg}">${t}</text>`;
  cx += w + 12;
}
const stack = wrap(900, cy + 100, `
<rect width="900" height="${cy + 100}" rx="22" fill="${INK}"/>
<text x="28" y="40" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="3" fill="${GOLD}">TOP LANGUAGES &amp; TOOLS</text>
${chipSvg}
${ulosBand(0, cy + 70, 900, 30)}
`, "Tech stack");

fs.mkdirSync(new URL("./assets/", import.meta.url), { recursive: true });
for (const [n, s] of Object.entries({ hero, wrapped, stack }))
  fs.writeFileSync(new URL(`./assets/${n}.svg`, import.meta.url), s);
console.log({ total: cal.totalContributions, best, bm: MONTHS[bm], bd: DOW[bd] });

// One clickable neon card (SVG) per featured project, same style as wrapped.svg.
import fs from "node:fs";
const U = "RivaelManurung";
const SANS = "'Helvetica Neue',Arial,sans-serif", MONO = "'SFMono-Regular',Menlo,Consolas,monospace";
const P = [
  ["HRIS-Payroll", "PL/pgSQL", "Sistem HRIS dan penggajian karyawan", "#d4f53c", "#000"],
  ["sistem-kas-gereja", "TypeScript", "Pencatatan kas gereja", "#ff6fae", "#000"],
  ["DigitalLetter", "TypeScript", "Pengelolaan surat digital", "#b9a4ff", "#000"],
  ["service_nusantara", "Go", "Backend service dengan Go", "#ff6a2b", "#000"],
  ["LMS", "TypeScript", "Learning management system", "#2b2bff", "#fff"],
  ["portofolio-rivael", "TypeScript", "Portofolio pribadi", "#f5efe6", "#000"],
];
fs.mkdirSync("assets", { recursive: true });
P.forEach(([name, lang, desc, bg, fg], i) => {
  const size = name.length > 14 ? 33 : 44;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="190" viewBox="0 0 440 190" role="img" aria-label="${name}"><title>${name}</title>
<style>
.a{opacity:0;animation:in .6s cubic-bezier(.2,.8,.2,1) ${0.1 + i * 0.12}s forwards}
@keyframes in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.ar{transform-box:fill-box;animation:nudge 2s ease-in-out infinite}
@keyframes nudge{50%{transform:translate(4px,-4px)}}
.sp{transform-box:fill-box;transform-origin:center;animation:tw 2.6s ease-in-out ${i * 0.3}s infinite}
@keyframes tw{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.65) rotate(45deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;opacity:1!important;transform:none!important}}
</style>
<g class="a"><rect width="440" height="190" rx="20" fill="${bg}"/>
<text x="24" y="36" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="2" fill="${fg}" opacity=".7">PROJECT ${String(i + 1).padStart(2, "0")}</text>
<path class="ar" d="M392 28 h22 v22 M414 28 l-24 24" fill="none" stroke="${fg}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="22" y="100" font-family="${SANS}" font-size="${size}" font-weight="900" letter-spacing="-1.5" fill="${fg}">${name}</text>
<text x="24" y="130" font-family="${SANS}" font-size="16" fill="${fg}">${desc}</text>
<rect x="24" y="146" width="${lang.length * 9 + 28}" height="28" rx="14" fill="${fg}"/><text x="${24 + (lang.length * 9 + 28) / 2}" y="165" text-anchor="middle" font-family="${MONO}" font-size="12" font-weight="700" fill="${bg}">${lang}</text>
<path class="sp" d="M398 150 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4z" fill="${fg}" opacity=".85"/></g></svg>`;
  fs.writeFileSync(`assets/project-${i + 1}.svg`, svg);
});
const cell = ([n], i) => `<a href="https://github.com/${U}/${n}"><img src="assets/project-${i + 1}.svg" width="49%" alt="${n}"/></a>`;
const md = `<p align="center"><img src="assets/wrapped.svg" alt="Rivael's 2026 Wrapped"/></p>

<p align="center">👋 Hai, aku <b>Rivael Hasiholan Manurung</b>. Peduli pada bagian software yang tidak terlihat user tapi selalu terasa: <b>desain API, pemodelan data, dan keandalan sistem.</b></p>

<h3 align="center">Proyek pilihan</h3>

<p align="center">
${P.map(cell).join("\n")}
</p>
`;
fs.writeFileSync("README.md", md);

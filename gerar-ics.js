// Gera calendario-academico-2027.ics a partir da lista de eventos em index.html.
// Rode "node gerar-ics.js" sempre que alterar um evento, antes de publicar.
const fs = require("fs"), vm = require("vm"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const pega = nome => { const m = html.match(new RegExp("const " + nome + " = ([\\s\\S]*?\\n[\\]}]);")); if (!m) throw new Error("Não achei " + nome); return m[1]; };
const ctx = {}; vm.createContext(ctx);
vm.runInContext('const TDE = "Sábado letivo que pode ser computado como TDE.";' +
  "var CATS = " + pega("CATS") + "; var FONTES = " + pega("FONTES") + "; var RAW = " + pega("RAW") + ";", ctx);
const { CATS, FONTES, RAW } = ctx, ANO = 2027;
const pad = n => String(n).padStart(2, "0");
const data = s => { const p = s.split("-").map(Number); return p.length === 3 ? new Date(Date.UTC(p[0], p[1] - 1, p[2])) : new Date(Date.UTC(ANO, p[0] - 1, p[1])); };
const f = d => d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate());
const x = s => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
// Linhas com mais de 75 octetos são dobradas, como pede o padrão iCalendar.
const dobra = l => { const out = []; let cur = ""; for (const ch of l) { if (Buffer.byteLength(cur + ch) > (out.length ? 74 : 75)) { out.push(cur); cur = ch; } else cur += ch; } out.push(cur); return out.join("\r\n "); };
const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Faculdade Donaduzzi//Calendario Academico 2027//PT", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
  "X-WR-CALNAME:Calendário Acadêmico 2027 · Faculdade Donaduzzi", "X-WR-TIMEZONE:America/Sao_Paulo", "REFRESH-INTERVAL;VALUE=DURATION:PT12H", "X-PUBLISHED-TTL:PT12H"];
const agora = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
let n = 0;
for (const r of RAW) {
  if (!r[0]) continue;
  const s = data(r[0]), e = r[1] ? data(r[1]) : s, fim = new Date(e.getTime() + 864e5);
  L.push("BEGIN:VEVENT", "UID:" + r[0].slice(-5).replace("-", "") + "-" + slug(r[3]) + "@calendario-academico-2027", "DTSTAMP:" + agora,
    "DTSTART;VALUE=DATE:" + f(s), "DTEND;VALUE=DATE:" + f(fim), "SUMMARY:" + x(r[3]),
    "DESCRIPTION:" + x([r[4], CATS[r[2]].nome + ".", "Fonte: " + FONTES[r[5]] + ".", "https://tampelini.github.io/calendario-academico-2027/"].filter(Boolean).join(" ")),
    "CATEGORIES:" + x(CATS[r[2]].nome), "TRANSP:TRANSPARENT", "END:VEVENT");
  n++;
}
L.push("END:VCALENDAR");
fs.writeFileSync(path.join(__dirname, "calendario-academico-2027.ics"), L.map(dobra).join("\r\n") + "\r\n");
console.log(n + " eventos gravados em calendario-academico-2027.ics");

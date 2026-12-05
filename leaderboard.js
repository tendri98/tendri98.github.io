// Günlük maden skor tablosu. DB = Firebase Realtime Database adresi (oyundaki Daily.DB_URL ile aynı).
const DB = "https://dig-dig-digga-default-rtdb.europe-west1.firebasedatabase.app";
const TOP = 50;
const T = {
  tr: { none: "Bu gün için henüz skor yok.", off: "Skor tablosu yakında açılıyor.", err: "Tablo yüklenemedi.", today: "Bugün" },
  en: { none: "No scores for this day yet.", off: "The leaderboard opens soon.", err: "Could not load the leaderboard.", today: "Today" }
};
let lang = localStorage.getItem("lang") || "en";
const utcToday = () => new Date().toISOString().slice(0, 10);
let day = new URLSearchParams(location.search).get("d") || utcToday();
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const fmt = n => "$" + Math.floor(n).toLocaleString("en-US");

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-tr]").forEach(e => e.textContent = e.dataset[lang]);
  document.getElementById("lang").textContent = lang === "tr" ? "EN" : "TR";
  showDate();
}
function showDate() {
  document.getElementById("date").textContent = day === utcToday() ? `${T[lang].today} · ${day}` : day;
  document.getElementById("next").disabled = day >= utcToday();
}
function shift(n) {
  const d = new Date(day + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n);
  day = d.toISOString().slice(0, 10); showDate(); load();
}
async function load() {
  const rows = document.getElementById("rows"), msg = document.getElementById("msg");
  rows.innerHTML = ""; msg.textContent = "…";
  if (!DB) { msg.textContent = T[lang].off; return; }
  try {
    const r = await fetch(`${DB}/daily/${day}.json?orderBy=%22s%22&limitToLast=${TOP}`);
    if (!r.ok) throw new Error(r.status);
    const data = await r.json() || {};
    const list = Object.values(data).filter(e => e && typeof e.s === "number" && e.s >= 0 && e.s <= 500000)
      .sort((a, b) => b.s - a.s);
    msg.textContent = list.length ? "" : T[lang].none;
    rows.innerHTML = list.map((e, i) =>
      `<tr class="${i < 3 ? "top1" : ""}"><td class="r">${i + 1}.</td><td>${esc(String(e.n || "?").slice(0, 16))}</td><td class="s">${fmt(e.s)}</td></tr>`).join("");
  } catch (e) { msg.textContent = T[lang].err; }
}
document.getElementById("lang").onclick = () => { lang = lang === "tr" ? "en" : "tr"; localStorage.setItem("lang", lang); applyLang(); load(); };
document.getElementById("prev").onclick = () => shift(-1);
document.getElementById("next").onclick = () => shift(1);
applyLang(); load();
setInterval(() => { if (day === utcToday()) load(); }, 60000);

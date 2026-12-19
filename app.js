// Siteyi games.js'deki listeden çizer. Burayı değiştirmen gerekmez.
(function () {
  let lang = "en";  // site önce İngilizce açılır; TR düğmesiyle Türkçe seçilir
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (lang !== "tr") lang = "en";

  const T = {
    tr: { board: "SKOR TABLOSU", play: "OYNA", apk: "ANDROID APK İNDİR", shots: "Ekran görüntüleri", free: "ÜCRETSİZ" },
    en: { board: "HIGH SCORES", play: "PLAY", apk: "DOWNLOAD ANDROID APK", shots: "Screenshots", free: "FREE" }
  };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.getElementById("lang").textContent = lang === "tr" ? "EN" : "TR";
    document.querySelectorAll("[data-tr]").forEach(el => { el.textContent = el.dataset[lang]; });

    document.getElementById("games").innerHTML = (window.GAMES || []).map(g => `
      <article class="card" id="${esc(g.id)}">
        <div class="card-head">
          <img class="icon" src="${esc(g.icon)}" alt="" width="72" height="72">
          <div>
            <h2>${esc(g.title)}</h2>
            <div class="meta"><span class="badge">${t.free}</span> <span class="ver">${esc(g.version || "")}</span></div>
          </div>
        </div>
        ${g.shots && g.shots.length ? `<img class="hero" src="${esc(g.shots[0])}" alt="${esc(g.title)}" data-zoom>` : ""}
        <p class="desc">${esc((g.desc && (g.desc[lang] || g.desc.tr)) || "")}</p>
        <div class="tags">${(g.tags || []).map(x => `<span>${esc(x)}</span>`).join("")}</div>
        ${g.play ? `<div class="dl"><a class="btn" href="${esc(g.play)}">${t.play} <small>${esc((g.platform && (g.platform[lang] || g.platform.tr)) || "")}</small></a>${g.board ? ` <a class="btn" href="${esc(g.board)}">🏆 ${t.board}</a>` : ""}${g.apk ? ` <a class="btn" href="${esc(g.apk)}" download="${esc(g.apkName || "")}">📱 ${t.apk}</a>` : ""}</div>` : ""}
        ${g.shots && g.shots.length > 1 ? `
        <h3>${t.shots}</h3>
        <div class="shots">${g.shots.slice(1).map(s => `<img src="${esc(s)}" alt="" loading="lazy" data-zoom>`).join("")}</div>` : ""}
      </article>`).join("");
  }

  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "tr" ? "en" : "tr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });

  const lb = document.getElementById("lightbox");
  document.addEventListener("click", e => {
    if (e.target.matches("[data-zoom]")) { lb.querySelector("img").src = e.target.src; lb.hidden = false; }
    else if (e.target.closest("#lightbox")) lb.hidden = true;
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();

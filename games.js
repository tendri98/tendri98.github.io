// ============================================================
//  OYUN LİSTESİ / GAME LIST
//  Yeni oyun eklemek için: aşağıdaki { ... } bloğunu kopyala,
//  virgülle ayırıp altına yapıştır ve bilgileri değiştir.
//  Görseller: games/<oyun-klasoru>/ içine koy.
// ============================================================

window.GAMES = [
  {
    id: "dig-dig-digga",
    title: "dig dig digga!",
    version: "v0.0.2",
    icon: "games/dig-dig-digga/icon.png",
    tags: ["Kazı / Mining", "Piksel / Pixel art", "Co-op"],
    desc: {
      tr: "Aracınla yerin derinliklerine kaz, maden topla, günlük kotayı doldur. İşçi tut, matkabını geliştir, sandıklardan ödül seç. Gün bitmeden yüzeye dön!",
      en: "Drill deep underground, collect ore and hit the daily quota. Hire workers, upgrade your drill and pick rewards from chests. Get back to the surface before the shift ends!"
    },
    shots: [
      "games/dig-dig-digga/shot1.jpg",
      "games/dig-dig-digga/shot2.jpg",
      "games/dig-dig-digga/shot3.jpg",
      "games/dig-dig-digga/shot4.jpg",
      "games/dig-dig-digga/shot5.jpg",
      "games/dig-dig-digga/shot6.jpg"
    ],
    board: "leaderboard.html",   // günlük maden skor tablosu
    play: "games/dig-dig-digga/play/index.html",   // tarayıcıda oynanan sürümün klasörü
    platform: { tr: "Bilgisayarda veya telefonda, tarayıcıda oyna", en: "Play in your browser on computer or phone" }
  }

  // , {  ← ikinci oyun buraya (başındaki virgülü unutma)
  //   id: "yeni-oyun",
  //   title: "Yeni Oyun",
  //   version: "v0.1",
  //   icon: "games/yeni-oyun/icon.png",
  //   tags: ["Tür"],
  //   desc: { tr: "Türkçe açıklama", en: "English description" },
  //   shots: ["games/yeni-oyun/shot1.jpg"],
  //   play: "games/yeni-oyun/play/index.html",
  //   platform: { tr: "Tarayıcıda oyna", en: "Play in your browser" }
  // }
];

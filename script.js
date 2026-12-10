// لیست بازی‌هات اینجاست. برای اضافه کردن بازی جدید، یه بلوک مثل بقیه کپی کن.
const games = [
  {
    icon: "🐱",
    title: "ZERO CAT",
    description: "گربه‌ات رو غذا بده، حموم کن و بخوابونش! با مینی‌گیم‌ها سکه جمع کن و غذا بخر.",
    link: "ZERO_CAT.html"
  }
  // برای بازی جدید، یه بلوک مثل بالا کپی کن (بعد از ویرگول)
];

const container = document.getElementById("games");

games.forEach(function (game) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = game.link;
  card.target = "_blank";
  card.rel = "noopener";
  card.innerHTML =
    '<div class="icon">' + game.icon + '</div>' +
    '<h2>' + game.title + '</h2>' +
    '<p>' + game.description + '</p>' +
    '<span class="btn">بازی کن</span>';
  container.appendChild(card);
});

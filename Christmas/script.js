document.getElementById("wishBtn").addEventListener("click", () => {
  for (let i = 0; i < 100; i++) {
    createSnowflake();
    createStar();
    createGift();
  }
});

function createSnowflake() {
  const snowflake = document.createElement("div");
  snowflake.classList.add("snowflake");
  snowflake.textContent = "❄️";
  snowflake.style.left = Math.random() * 100 + "vw";
  snowflake.style.animationDuration = (Math.random() * 2 + 3) + "s";
  document.body.appendChild(snowflake);
  setTimeout(() => snowflake.remove(), 10000);

}

function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.textContent = "✨";
  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = (Math.random() * 2 + 3) + "s";
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 10000);
}

function createGift() {
  const gift = document.createElement("div");
  gift.classList.add("gift");
  gift.textContent = "🎁";
  gift.style.left = Math.random() * 100 + "vw";
  gift.style.animationDuration = (Math.random() * 2 + 3) + "s";
  document.body.appendChild(gift);
  setTimeout(() => gift.remove(), 10000);
}

// Random rotation for polaroid photos
document.addEventListener("DOMContentLoaded", () => {
  const polaroids = document.querySelectorAll(".photos img");
  polaroids.forEach(img => {
    const randomRotation = Math.random() * 10 - 5; // -5 to 5 degrees
    img.style.setProperty('--rotation', `${randomRotation}deg`);
  });
});

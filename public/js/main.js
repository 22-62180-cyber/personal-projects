const quotes = [
  "Hard work beats talent when talent doesn't work hard.",
  "Persistence and effort are the keys to success for every student.",
  "Every challenge you face as a hardworking student is shaping your future.",
  "Part-time work teaches discipline and makes education more rewarding.",
  "Stay consistent, stay motivated, and every goal is achievable."
];

function changeQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.querySelector('.quote').innerText = quotes[randomIndex];
}
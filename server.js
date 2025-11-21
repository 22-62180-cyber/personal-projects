// server.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const fullName = "Evarie Honey Flor L. Espina";
const classSection = "BSIT BA-4102";
const quote = "Being a hardworking student and part-timer teaches me discipline, perseverance, and the value of every opportunity.";

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My Aesthetic Node.js Page</title>
      <link rel="stylesheet" href="style.css">
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
    </head>
    <body>
      <div class="background">
        <div class="card">
          <h1>Welcome to My Page!</h1>
          <p><strong>Full Name:</strong> ${fullName}</p>
          <p><strong>Class Section:</strong> ${classSection}</p>
          <p class="quote">"${quote}"</p>
          <button onclick="changeQuote()">Get Motivated!</button>
        </div>
      </div>

      <script>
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
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
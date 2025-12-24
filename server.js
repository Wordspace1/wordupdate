const express = require("express");
const app = express();
const PORT = 3000;

// ⏰ SET WAKTU AKHIR (UBAH SESUAI MAU KAMU)
const endTime = new Date("2025-12-31T23:59:59").getTime();

app.use(express.static("public"));

app.get("/time", (req, res) => {
  res.json({
    now: Date.now(),
    end: endTime
  });
});

app.listen(PORT, () => {
  console.log("Server jalan di http://localhost:" + PORT);
});

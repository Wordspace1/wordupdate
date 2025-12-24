async function startCountdown() {
  const res = await fetch("/time");
  const data = await res.json();

  const offset = data.end - data.now;

  function update() {
    const now = Date.now();
    let diff = data.end - now;

    if (diff <= 0) {
      window.location.href = "main.html";
      return;
    }

    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById("timer").innerText =
      `${h.toString().padStart(2,"0")}:` +
      `${m.toString().padStart(2,"0")}:` +
      `${s.toString().padStart(2,"0")}`;
  }

  update();
  setInterval(update, 1000);
}

startCountdown();

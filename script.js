window.addEventListener("load", () => {
  const app = document.getElementById("app");
  const loading = document.getElementById("loading");
  const themeToggle = document.getElementById("themeToggle");
  const musicToggle = document.getElementById("musicToggle");
  const volumeControl = document.getElementById("volumeControl");
  const bgMusic = document.getElementById("bgMusic");
  const oldTheme = document.getElementById("oldTheme");
  const funFact = document.getElementById("funFact");

  if (loading && app) {
    setTimeout(() => {
      loading.classList.add("hidden");
      app.classList.remove("hidden");
    }, 1000);
  }

  const savedTheme = localStorage.getItem("theme") || "dark";
  document.body.classList.add(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light");
      const mode = document.body.classList.contains("light") ? "light" : "dark";
      localStorage.setItem("theme", mode);
    });
  }

  if (oldTheme) {
    oldTheme.addEventListener("click", () => {
      alert("Switched to Old Hexvian Theme!");
      document.body.style.background = "#000";
      document.body.style.color = "#0ff";
      document.body.style.textShadow = "0 0 15px cyan";
    });
  }

  if (bgMusic) {
    const enabled = localStorage.getItem("musicEnabled") === "true";
    const volume = parseFloat(localStorage.getItem("musicVolume")) || 0.5;
    bgMusic.volume = volume;
    if (enabled) bgMusic.play().catch(() => console.log("Autoplay blocked"));
  }

  if (musicToggle) {
    musicToggle.checked = localStorage.getItem("musicEnabled") === "true";
    musicToggle.addEventListener("change", (e) => {
      localStorage.setItem("musicEnabled", e.target.checked);
      if (e.target.checked) bgMusic.play();
      else bgMusic.pause();
    });
  }

  if (volumeControl) {
    volumeControl.value = localStorage.getItem("musicVolume") || 0.5;
    volumeControl.addEventListener("input", (e) => {
      const vol = parseFloat(e.target.value);
      bgMusic.volume = vol;
      localStorage.setItem("musicVolume", vol);
    });
  }

  if (funFact) {
    funFact.addEventListener("click", () => {
      window.location.href = "settings.html";
    });
  }
});

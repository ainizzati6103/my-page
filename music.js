const music = document.getElementById("bgMusic");
const playPauseBtn = document.getElementById("playPause");
const volumeControl = document.getElementById("volumeControl");

// Default volume
music.volume = volumeControl.value;

// Browser autoplay fix (1st interaction)
window.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    playPauseBtn.textContent = "⏸";
  }
}, { once: true });

// Play / Pause button
playPauseBtn.addEventListener("click", (e) => {
  e.stopPropagation();

  if (music.paused) {
    music.play();
    playPauseBtn.textContent = "⏸";
  } else {
    music.pause();
    playPauseBtn.textContent = "▶";
  }
});

// Volume control
volumeControl.addEventListener("input", () => {
  music.volume = volumeControl.value;
});

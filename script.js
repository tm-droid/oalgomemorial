const song = document.getElementById("bg-song");
song.muted = true;
song.loop = true;

song.play().catch(() => {
  document.addEventListener("click", () => song.play(), { once: true });
});


const unmuteAudio = () => {
  song.muted = false;
  song.play().catch(() => {});
  document.removeEventListener("click", unmuteAudio);
  document.removeEventListener("touchstart", unmuteAudio);
  document.removeEventListener("keydown", unmuteAudio);
};

document.addEventListener("click", unmuteAudio);
document.addEventListener("touchstart", unmuteAudio);
document.addEventListener("keydown", unmuteAudio);
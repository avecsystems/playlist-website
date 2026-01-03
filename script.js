const videoPlayer = document.getElementById("videoPlayer");
const playlistItems = document.querySelectorAll("#playlist li");

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    playlistItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    videoPlayer.src = item.dataset.src;
    videoPlayer.play();
  });
});
let currentIndex = 0;

playlistItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = index;
  });
});

videoPlayer.addEventListener("ended", () => {
  currentIndex = (currentIndex + 1) % playlistItems.length;
  playlistItems[currentIndex].click();
});

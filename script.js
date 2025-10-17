// ======== HERO BUTTON FUNCTION ========
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  startBtn.textContent = "Loading...";
  startBtn.style.background = "#b8b8ff";

  setTimeout(() => {
    startBtn.textContent = "Get Started";
    alert("Feature coming soon! 🚀");
    startBtn.style.background = "var(--secondary)";
  }, 1500);
});

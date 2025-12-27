const toggle = document.getElementById("bb8Switch");
const statusText = document.getElementById("statusText");

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    statusText.textContent = "MODE: ON 🚀";
    console.log("BB8 Toggle ON");
    document.body.style.background =
      "radial-gradient(circle at top, #1e3c72, #000)";
  } else {
    statusText.textContent = "MODE: OFF 🌙";
    console.log("BB8 Toggle OFF");
    document.body.style.background =
      "radial-gradient(circle at top, #0b1d3a, #000)";
  }
});
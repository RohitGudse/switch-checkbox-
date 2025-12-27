const lever = document.getElementById("lever");
const box = document.getElementById("box");

let isOn = false;

lever.addEventListener("click", () => {
  isOn = !isOn;

  lever.classList.toggle("flip", isOn);
  box.classList.toggle("active", isOn);

  // Bounce animation
  lever.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.1)" },
      { transform: "scale(1)" }
    ],
    { duration: 300, easing: "ease-out" }
  );

  console.log(isOn ? "SWITCH ON" : "SWITCH OFF");
});

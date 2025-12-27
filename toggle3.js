const power = document.getElementById("power");
const button = document.querySelector(".button");

button.addEventListener("click", () => {
  // Small bounce animation
  button.animate(
    [
      { transform: "translateZ(20px) rotateX(-25deg) scale(1)" },
      { transform: "translateZ(20px) rotateX(0deg) scale(1.05)" },
      { transform: "translateZ(20px) rotateX(-25deg) scale(1)" }
    ],
    {
      duration: 300,
      easing: "ease-out"
    }
  );

  console.log(power.checked ? "POWER ON" : "POWER OFF");
});

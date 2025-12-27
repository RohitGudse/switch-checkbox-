const checkbox = document.getElementById("check");
const circle = document.querySelector(".toggle__circle");
const nText = document.querySelector(".n");
const fText = document.querySelector(".f");

checkbox.addEventListener("change", () => {
  // Bounce animation
  circle.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.2)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 400,
      easing: "ease-out"
    }
  );

  // Text animation logic
  if (checkbox.checked) {
    fText.style.opacity = "1";
    fText.style.color = "#41a63c";
    fText.style.transform = "scale(1.1)";

    nText.style.opacity = "0.4";
    nText.style.color = "#555";
    nText.style.transform = "scale(1)";
    console.log("F Mode ON");
  } else {
    nText.style.opacity = "1";
    nText.style.color = "#333";
    nText.style.transform = "scale(1.1)";

    fText.style.opacity = "0.4";
    fText.style.color = "#555";
    fText.style.transform = "scale(1)";
    console.log("N Mode ON");
  }
});

const Rectangle14 = document.querySelector(".Rectangle14");

// Animate In

Rectangle14.addEventListener("mouseenter", (e) => {
  Rectangle14.style.transition = "none";
  
  Rectangle14.style.transform = "translateZ(3px)";
});

// Animate Out

card.addEventListener("mouseleave", (e) => {
  Rectangle14.style.transition = "all 0.5s ease";
  Rectangle14.style.transform = `rotateY(0deg) rotateX(0deg)`;
  Rectangle14.style.transform = "translateZ(0px)";

});
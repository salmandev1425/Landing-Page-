// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = () => {

  navLinks.classList.toggle("active");

};

// SCROLL ANIMATION

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 400;

    if(window.scrollY >= sectionTop){

      section.style.opacity = "1";
      section.style.transform = "translateY(0)";

    }

  });

});

// INITIAL STYLE

sections.forEach(section => {

  section.style.opacity = "0";
  section.style.transform = "translateY(80px)";
  section.style.transition = "1s";

});
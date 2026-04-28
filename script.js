 // Banner Slider
 let index = 0;
 const slides = document.querySelectorAll(".banner_slide img");

 function changeBanner() {
     slides.forEach(slide => slide.classList.remove("active"));
     index = (index + 1) % slides.length;
     slides[index].classList.add("active");
 }

 setInterval(changeBanner, 3000);

 // Hamburger Menu
 const hamburger = document.getElementById('hamburger');
 const navMenu = document.getElementById('nav-menu');

 if (hamburger && navMenu) {
     hamburger.addEventListener('click', () => {
         navMenu.classList.toggle('active');
     });
 }
// "use strict";
// For the manu
const navBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

navBtn.addEventListener("click", () => {
 navLinks.classList.toggle("show");
     
 const isOpen = navLinks.classList.contains("show");
 if (isOpen) {
    navBtn.innerHTML = "&times;"; 
 } else{
    navBtn.innerHTML = "&#9776;";
 }
})

const navlink = document.querySelectorAll("#link");

navlink.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        navBtn.innerHTML = "&#9776;";
    })
 })
// FOr the switch buttons
// TOggle for the second tab
const switchBtn = document.querySelectorAll('.switch-btn');
const tabContents = document.querySelectorAll('.dashboard-grid.tab-content');

for (let i = 0; i < switchBtn.length; i++) {
   switchBtn[i].addEventListener('click', function(){
      const targetId = this.getAttribute('data-tab');

      for (let j = 0; j < switchBtn.length; j++) {
         switchBtn[j].classList.remove('active')
         
      }
      this.classList.add('active');

      for (let k = 0; k < tabContents.length; k++) {
        tabContents[k].classList.remove('active');
         
      }
      document.getElementById(targetId).classList.add('active');
   })
   
}
// for the floating avatars
const avatarHero =  document.querySelector(".footer-cta");
const avatars = document.querySelectorAll(".avatar");

avatarHero.addEventListener('mousemove',(e) =>{
   const rect = avatarHero.getBoundingClientRect();
   const centerX = rect.width/2;
   const centerY = rect.height/2;





   const mouseX = e.clientX - rect.left - centerX;
   const mouseY = e.clientY - rect.top - centerY;

   avatars.forEach(avatar =>{
      const speed =  avatar.dataset.speed;
      const x = mouseX * speed;
      const y = mouseY * speed;

      avatar.style.transform = 'translate($(x)px, $(y)px)';
   });
});

// When mouse leaves 
avatarHero.addEventListener("mouseleave",()=>{
   avatars.forEach(avatar =>{
      avatar.style.transform = 'translate (0,0)'
   })
})
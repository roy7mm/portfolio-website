// Dark Mode Toggle

const darkBtn = document.getElementById("darkMode");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    else{
        darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});


// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click",()=>{

    if(navLinks.style.display === "flex"){
        navLinks.style.display="none";
    }
    else{
        navLinks.style.display="flex";
        navLinks.style.flexDirection="column";
        navLinks.style.position="absolute";
        navLinks.style.top="70px";
        navLinks.style.right="20px";
        navLinks.style.background="#222";
        navLinks.style.padding="20px";
    }

});
// sidebar closes when click on x on mobile
const x=document.getElementById("crossmark");
const sidebar=document.getElementById("sidebar");
x.addEventListener('click',function(){
    sidebar.style.display="none";
}) 
// sidebar opens when click on x on mobile
const hum=document.getElementById("humburger");
hum.addEventListener('click',function(){
    sidebar.style.display="block";
}) 

// theme
const darktheme = document.getElementById("darktheme");
darktheme.addEventListener("click", function () {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        darktheme.classList.replace("fa-sun", "fa-moon");
    } 
    else {
        document.documentElement.setAttribute("data-theme", "dark");
        darktheme.classList.replace("fa-moon", "fa-sun");
    }
});
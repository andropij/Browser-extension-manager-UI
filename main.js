document.querySelector("button").addEventListener("click", ()=> document.documentElement.classList.toggle("dark"));

const element = document.getElementById('dark-theme');
const Image = document.getElementById('sun');
const card = document.getElementsByClassName('card');



document.querySelector("button").addEventListener("click", ()=> {
    Image.src = 'images/icon-moon.svg';
    if (document.documentElement.classList.contains('dark')) {
        Image.src = 'images/icon-sun.svg'
    };
});

document.querySelector("button").addEventListener("click", ()=> document.documentElement.classList.toggle("dark"));
document.querySelector("button").addEventListener("click", ()=> document.documentElement.classList.toggle("dark"));
document.querySelector("button").addEventListener("click", ()=> card.documentElement.classList.toggle("dark"));

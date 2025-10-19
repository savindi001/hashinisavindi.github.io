let search = document.querySelector('.search-box');

document.querySelector("#search-icon").onclick =()=>{
    search.classList.toggle('active');
    navbar.classList.remove('active');
}

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

document.querySelector('#menu-icon').onclick = ()=> {
    navbar.classList.toggle('active');
    search.classList.remove('active');

}
window.onscroll =() => {
    navbar.classList.remove('active');
    search.classList.remove('active');
}
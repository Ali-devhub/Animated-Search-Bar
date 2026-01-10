let mic_icon = document.querySelector(".mic-icon");
let magnifier = document.querySelector(".magnifier");
let searchBarContainer = document.querySelector(".search-bar-container");

magnifier.addEventListener("click",()=>{
    searchBarContainer.classList.toggle("active");

});


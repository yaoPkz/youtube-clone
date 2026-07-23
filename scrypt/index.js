


function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("hide");
}

function toggleBell() {
    const bell = document.getElementById("bell");
    bell.classList.toggle("hide");
}

const search = document.getElementById("search");
const cards = document.querySelectorAll(".card");

search.addEventListener("input", function () {

    const text = search.value.toLowerCase();

    cards.forEach(function(card){

        const title = card.querySelector("h1").textContent.toLowerCase();

        if(title.includes(text)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});

const params = new URLSearchParams(window.location.search);
const video = params.get("video");

if (video) {
    const source = document.getElementById("videoSource");
    source.src = "./videos/" + video; // Folder where your videos are stored
    document.getElementById("player").load();
}
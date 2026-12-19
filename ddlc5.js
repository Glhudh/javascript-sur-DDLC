const darkModeBtn = document.getElementById("dark-mode");


if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
}


darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "enabled");
    } else {
        localStorage.setItem("darkMode", "disabled");
    }

});

const bouton = document.getElementById("toggleMenu");
const menu = document.getElementById("navigation");

bouton.addEventListener("click", function() {
    menu.classList.toggle("hidden");
});
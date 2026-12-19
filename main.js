console.log('Hello world.');


let prenom = 'Junie';
let age = 18
console.log("Je m'appelle " + prenom + ", j'ai 18 ans!");


let nombre1 = 10;
let nombre2 = 5;
let addition = nombre1 + nombre2;
console.log("Addition :", addition);
let soustraction = nombre1 - nombre2;
console.log("Soustraction :", soustraction);
let multiplication = nombre1 * nombre2;
console.log("Multiplication :", multiplication);
let division = nombre1 / nombre2;
console.log("Division :", division);


let estOuverte = false
if (estOuverte) {
  console.log("La porte est ouverte.");
} else {
  console.log("La porte est fermée.");
}


const blaze = prompt("Quel est ton prénom ?");


const codeSecret = "6666";
const saisie = prompt("Entrez le code à 4 chiffres :");
if (saisie === codeSecret) {
  alert("Coffre Ouvert");
} else {
  alert("Coffre Fermé");
}

function direBonjour() {
  console.log("Hello World");
}

direBonjour();
function direBonjourA(prenom) {
  console.log("Bonjour " + prenom);
}
direBonjourA("Junie");

function additionner(a, b) {
  const resultat = a + b;
  console.log(resultat);
}
additionner(7, 3);

function calculer(A, B, C) {
  let resultat;

  if (C === "+") {
    resultat = A + B;
  } else if (C === "-") {
    resultat = A - B;
  } else {
    console.log("Opérateur non valide. Utilisez '+' ou '-'.");
    return; 
  }

  console.log("Le résultat est : " + resultat);
}

// pour le dark mode sans que j'ai à l'activer à chaque fois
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


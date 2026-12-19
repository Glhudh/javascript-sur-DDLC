
const personnages = {
    monika: {
        nom: "Monika",
        pv: 100,
        attaques: [
            { nom: "Manipulation du code", degats: 15 },
            { nom: "Regard destructeur", degats: 20 },
            { nom: "Effacement", degats: 30 },
            { nom: "Just Monika ", degats: 45, ultime: true }
        ]
    },

    sayori: {
        nom: "Sayori",
        pv: 100,
        attaques: [
            { nom: "Coup de tête", degats: 15 },
            { nom: "Tempête émotionnelle", degats: 20 },
            { nom: "Nuage de tristesse", degats: 25 },
            { nom: "Soleil radieux ", degats: 40, ultime: true }
        ]
    },

    natsuki: {
        nom: "Natsuki",
        pv: 100,
        attaques: [
            { nom: "Coup de poing", degats: 15 },
            { nom: "Cupcake explosif", degats: 25 },
            { nom: "Fureur de Natsuki", degats: 30 },
            { nom: "Tsundere Burst", degats: 40, ultime: true }
        ]
    },

    yuri: {
        nom: "Yuri",
        pv: 100,
        attaques: [
            { nom: "Frappe rapide", degats: 15 },
            { nom: "Plume tranchante", degats: 20 },
            { nom: "Regard hypnotique", degats: 30 },
            { nom: "Obsession", degats: 45, ultime: true }
        ]
    }
};

let monika;
let adversaire;
let joueurActuel;
let combatActif = false;

let compteurActions = {
    monika: 0,
    adversaire: 0
};

let rechargeUltime = {
    monika: 0,
    adversaire: 0
};

const selection = document.getElementById("adversaire");
const attaquesDiv = document.getElementById("attaques");
const journal = document.getElementById("journal");

function afficher(message) {
    const ligne = document.createElement("p");
    ligne.textContent = message;
    journal.prepend(ligne);

    console.log("[COMBAT]", message);
}

function commencerCombat() {
    monika = {
        ...personnages.monika,
        pv: 100
    };

    adversaire = {
        ...personnages[selection.value],
        pv: 100
    };

    compteurActions = {
        monika: 0,
        adversaire: 0
    };

    rechargeUltime = {
        monika: 0,
        adversaire: 0
    };

    joueurActuel = "monika";
    combatActif = true;

    journal.innerHTML = "";
    document.getElementById("resultat").textContent = "";

    document.getElementById("nom-adversaire").textContent =
        adversaire.nom;

    const portraits = {
        sayori: "💙",
        natsuki: "💗",
        yuri: "💜"
    };

    document.getElementById("portrait-adversaire").textContent =
        portraits[selection.value];

    afficher("Le combat commence !");
    afficher("Monika affronte " + adversaire.nom + " !");

    actualiserPV();
    afficherAttaques();
}

function actualiserPV() {
    document.getElementById("pv-monika").textContent =
        monika.pv + " / 100 PV";

    document.getElementById("pv-adversaire").textContent =
        adversaire.pv + " / 100 PV";

    document.getElementById("barre-monika").style.width =
        monika.pv + "%";

    document.getElementById("barre-adversaire").style.width =
        adversaire.pv + "%";

    document.getElementById("barre-monika").style.background =
        monika.pv <= 30 ? "red" : "#40c878";

    document.getElementById("barre-adversaire").style.background =
        adversaire.pv <= 30 ? "red" : "#40c878";
}

function afficherAttaques() {
    attaquesDiv.innerHTML = "";

    if (!combatActif) return;

    const personnage =
        joueurActuel === "monika" ? monika : adversaire;

    const nom = personnage.nom;

    document.getElementById("tour").textContent =
        "Tour de " + nom;

    personnage.attaques.forEach((attaque) => {
        const bouton = document.createElement("button");

        bouton.textContent = attaque.nom +
            " (" + attaque.degats + " dégâts)";

        const cooldownActif =
            attaque.ultime &&
            compteurActions[joueurActuel] < rechargeUltime[joueurActuel];

        bouton.disabled = cooldownActif;

        if (cooldownActif) {
            bouton.textContent += " (Recharge)";
        }

        bouton.addEventListener("click", () => {
            executerAttaque(attaque);
        });

        attaquesDiv.appendChild(bouton);
    });
}

function executerAttaque(attaque) {
    if (!combatActif) return;

    const attaquant =
        joueurActuel === "monika" ? monika : adversaire;

    const cible =
        joueurActuel === "monika" ? adversaire : monika;

    if (
        attaque.ultime &&
        compteurActions[joueurActuel] < rechargeUltime[joueurActuel]
    ) {
        return;
    }

    cible.pv = Math.max(0, cible.pv - attaque.degats);

    compteurActions[joueurActuel]++;

    if (attaque.ultime) {
        rechargeUltime[joueurActuel] =
            compteurActions[joueurActuel] + 2;
    }

    afficher(
        attaquant.nom + " utilise " +
        attaque.nom + " et inflige " +
        attaque.degats + " dégâts à " +
        cible.nom + " !"
    );

    actualiserPV();

    if (cible.pv <= 0) {
        combatActif = false;

        afficher(cible.nom + " a perdu le combat !");

        document.getElementById("tour").textContent =
            "Combat terminé !";

        document.getElementById("resultat").textContent =
            "🏆 " + attaquant.nom + " remporte la victoire !";

        attaquesDiv.innerHTML = "";

        console.log("[COMBAT] Vainqueur :", attaquant.nom);

        return;
    }

    joueurActuel =
        joueurActuel === "monika" ? "adversaire" : "monika";

    afficherAttaques();
}

document.getElementById("commencer").addEventListener(
    "click",
    commencerCombat
);

document.getElementById("recommencer").addEventListener(
    "click",
    commencerCombat
);

const darkModeButton = document.getElementById("dark-mode");

darkModeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "Light Mode ";
    } else {
        darkModeButton.textContent = "Dark Mode ";
    }
});
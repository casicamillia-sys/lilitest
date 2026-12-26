/// menu 
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav");
if (menuToggle && navMenu) {
    menuToggle.addEventListener("change", function () {
        navMenu.classList.toggle("ouvert", menuToggle.checked);
    });
}
// carosell
const boutonTheme = document.querySelector("#bouton-theme");
if (boutonTheme) {
    boutonTheme.addEventListener("click", function () {
        document.body.classList.toggle("sombre");
    });
}
const bouton = document.querySelector("#bouton");
if (bouton) {
    bouton.addEventListener("click", function () {
        const message = document.querySelector("#message");
        if (message) {
            message.textContent = "Le texte du paragraphe a été changé !";
        }
        document.body.style.backgroundColor = "lightblue";
    });
}
const diapositives = document.querySelectorAll(".carousel-slide");
const positionCarousel = document.querySelector("#position-carousel");
const precedent = document.querySelector("#precedent");
const suivant = document.querySelector("#suivant");
let indexActuel = 0;

function afficherDiapositive(index, direction) {
    diapositives.forEach(function (diapositive, i) {
        const estActive = i === index;
        diapositive.classList.remove("glisse-gauche", "glisse-droite");
        diapositive.classList.toggle("actif", estActive);
        diapositive.setAttribute("aria-hidden", String(!estActive));
        if (estActive && direction) {
            diapositive.classList.add(direction);
        }
    });
    if (positionCarousel) {
        positionCarousel.textContent = `${index + 1} / ${diapositives.length}`;
    }
}

if (diapositives.length > 0) {
    afficherDiapositive(indexActuel);

    if (precedent) {
        precedent.addEventListener("click", function () {
            indexActuel = (indexActuel - 1 + diapositives.length) % diapositives.length;
            afficherDiapositive(indexActuel, "glisse-droite");
        });
    }

    if (suivant) {
        suivant.addEventListener("click", function () {
            indexActuel = (indexActuel + 1) % diapositives.length;
            afficherDiapositive(indexActuel, "glisse-gauche");
        });
    }
}
//// JavaScript BOUTANT EN HAUT
const boutonHaut = document.querySelector("#retour-haut");
if (boutonHaut) {
    window.addEventListener("scroll", function () {
        boutonHaut.classList.toggle("visible", window.scrollY > 300);
    }, { passive: true });

    boutonHaut.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
//////////////////////// FAQ/////////////////////////////

document.addEventListener("DOMContentLoaded", function() {

    let questions = document.querySelectorAll(".faq-question");

    questions.forEach(function(question) {

        question.addEventListener("click", function() {

            let item = this.parentElement;

            document.querySelectorAll(".faq-item").forEach(function(faq) {

                if (faq !== item) {
                    faq.classList.remove("active");
                }

            });

            item.classList.toggle("active");

        });

    });

});

//////// contact form
const formulaireContact = document.querySelector("#form-contact");
if (formulaireContact) {
    function afficherErreur(champs, zoneErreur, message) {
        zoneErreur.textContent = message;
        champs.forEach(function (champ) {
            champ.classList.toggle("champ-erreur", message !== "");
            champ.setAttribute("aria-invalid", String(message !== ""));
        });
    }

    const verifications = [
        {
            champs: [formulaireContact.querySelector("#nom")],
            zoneErreur: formulaireContact.querySelector("#erreur-nom"),
            verifier: function (champ) {
                return champ.value.trim().length >= 2 ? "" : "Merci d'indiquer votre nom.";
            }
        },
        {
            champs: [formulaireContact.querySelector("#email")],
            zoneErreur: formulaireContact.querySelector("#erreur-email"),
            verifier: function (champ) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champ.value.trim())
                    ? ""
                    : "Merci d'indiquer un e-mail valide.";
            }
        },
        {
            champs: [formulaireContact.querySelector("#tel")],
            zoneErreur: formulaireContact.querySelector("#erreur-tel"),
            verifier: function (champ) {
                return /^0\d{9}$/.test(champ.value.trim())
                    ? ""
                    : "Merci d'indiquer un numéro à 10 chiffres commençant par 0.";
            }
        },
        {
            champs: Array.from(formulaireContact.querySelectorAll('input[name="reception"]')),
            zoneErreur: formulaireContact.querySelector("#erreur-reception"),
            verifier: function () {
                return formulaireContact.querySelector('input[name="reception"]:checked')
                    ? ""
                    : "Merci de choisir un mode de réception.";
            }
        },
        {
            champs: [formulaireContact.querySelector("#produit")],
            zoneErreur: formulaireContact.querySelector("#erreur-produit"),
            verifier: function (champ) {
                return champ.value !== "" ? "" : "Merci de choisir un produit.";
            }
        },
        {
            champs: [formulaireContact.querySelector("#quantite")],
            zoneErreur: formulaireContact.querySelector("#erreur-quantite"),
            verifier: function (champ) {
                const quantite = Number(champ.value);
                return champ.value !== "" && Number.isInteger(quantite) && quantite >= 1 && quantite <= 50
                    ? ""
                    : "La quantité doit être comprise entre 1 et 50.";
            }
        },
        {
            champs: [formulaireContact.querySelector("#date-retrait")],
            zoneErreur: formulaireContact.querySelector("#erreur-date"),
            verifier: function (champ) {
                return champ.value !== "" ? "" : "Merci de choisir une date de retrait.";
            }
        }
    ];

    function verifierChamp(regle) {
        const message = regle.verifier(regle.champs[0]);
        afficherErreur(regle.champs, regle.zoneErreur, message);
        return message === "";
    }

    verifications.forEach(function (regle) {
        regle.champs.forEach(function (champ) {
            ["input", "change"].forEach(function (evenement) {
                champ.addEventListener(evenement, function () {
                    if (regle.zoneErreur.textContent !== "") {
                        verifierChamp(regle);
                    }
                });
            });
        });
    });

    formulaireContact.addEventListener("submit", function (event) {
        event.preventDefault();
        const confirmation = formulaireContact.querySelector("#confirmation");
        confirmation.classList.add("cache");

        let formulaireValide = true;
        verifications.forEach(function (regle) {
            if (!verifierChamp(regle)) {
                formulaireValide = false;
            }
        });

        if (formulaireValide) {
            const nom = formulaireContact.querySelector("#nom").value.trim();
            confirmation.textContent = `Merci ${nom} ! Votre formulaire est valide.`;
            confirmation.classList.remove("cache");
            formulaireContact.reset();
            verifications.forEach(function (regle) {
                afficherErreur(regle.champs, regle.zoneErreur, "");
            });
        }
    });
}
/////////////////// produit 
const catalogue = [
    { nom: "Baklawa", prix: "200 DA", categorie: "Traditionnel", image: "baklawa.webp" },
    { nom: "Éclair", prix: "100 DA", categorie: "Pâtisserie", image: "Eclairs.webp" },
    { nom: "Macarons", prix: "300 DA/kg", categorie: "Macarons", image: "macarons.webp" },
    { nom: "Mille-feuille", prix: "Nous consulter", categorie: "Pâtisserie", image: "mille%20feille.webp" }
];
const conteneur = document.querySelector("#liste-produits");
const boutonsFiltre = document.querySelectorAll(".filtre");

function afficherProduits(liste) {
    if (!conteneur) {
        return;
    }

    conteneur.replaceChildren();
    liste.forEach(function (produit) {
        const carte = document.createElement("article");
        carte.className = "carte";

        const image = document.createElement("img");
        image.src = `images/${produit.image}`;
        image.alt = produit.nom;
        image.loading = "lazy";

        const titre = document.createElement("h3");
        titre.textContent = produit.nom;

        const prix = document.createElement("p");
        prix.className = "prix";
        prix.textContent = produit.prix;

        carte.append(image, titre, prix);
        conteneur.append(carte);
    });
}

boutonsFiltre.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        boutonsFiltre.forEach(function (filtre) {
            filtre.classList.remove("actif");
            filtre.setAttribute("aria-pressed", "false");
        });
        bouton.classList.add("actif");
        bouton.setAttribute("aria-pressed", "true");

        const categorie = bouton.dataset.categorie;
        const produitsFiltres = categorie === "Tous"
            ? catalogue
            : catalogue.filter(function (produit) {
                return produit.categorie === categorie;
            });
        afficherProduits(produitsFiltres);
    });
});

afficherProduits(catalogue);

// Animations de défilement et détails communs à toutes les pages.
document.addEventListener("DOMContentLoaded", function () {
    const elementsAnimes = document.querySelectorAll(
        "main section, main aside, main figure, .contact-form fieldset, .specialite-card, .liste-produits"
    );
    elementsAnimes.forEach(function (element) {
        element.classList.add("reveal");
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const observateur = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        elementsAnimes.forEach(function (element) {
            observateur.observe(element);
        });
    } else {
        elementsAnimes.forEach(function (element) {
            element.classList.add("visible");
        });
    }

    document.querySelectorAll(".nav a").forEach(function (lien) {
        const fichierLien = lien.getAttribute("href");
        if (fichierLien === window.location.pathname.split("/").pop() ||
            (window.location.pathname.endsWith("/") && fichierLien === "index.html")) {
            lien.setAttribute("aria-current", "page");
        }
    });
});

// Le carrousel avance seul, puis reste contrôlable par les boutons.
if (diapositives.length > 1) {
    const conteneurCarrousel = document.querySelector(".carosel-container");
    let minuterieCarrousel = null;

    function demarrerCarrousel() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        minuterieCarrousel = window.setInterval(function () {
            indexActuel = (indexActuel + 1) % diapositives.length;
            afficherDiapositive(indexActuel, "glisse-gauche");
        }, 5000);
    }

    function arreterCarrousel() {
        window.clearInterval(minuterieCarrousel);
    }

    demarrerCarrousel();
    if (conteneurCarrousel) {
        conteneurCarrousel.addEventListener("mouseenter", arreterCarrousel);
        conteneurCarrousel.addEventListener("mouseleave", demarrerCarrousel);
        conteneurCarrousel.addEventListener("focusin", arreterCarrousel);
        conteneurCarrousel.addEventListener("focusout", demarrerCarrousel);
    }
}

// --- 1. LES VARIABLES (THE VARIABLES) ---
let jour = 1; // Crée une boîte mémoire nommée "jour" et met le chiffre 1 dedans (Creates a memory box named "jour" and puts the number 1 inside)
let argent = 20; // Crée une boîte mémoire pour l'argent et met 20 dedans (Creates a memory box for money and puts 20 inside)
let stock = 0; // Crée une boîte mémoire pour le stock de citrons, qui commence à 0 (Creates a memory box for lemon stock, starting at 0)
let meteoActuelle = "Ensoleillé ☀️"; // Crée une boîte mémoire texte pour la météo du jour (Creates a text memory box for today's weather)

// --- 2. RÉCUPÉRATION DES ÉLÉMENTS HTML (GETTING HTML ELEMENTS) ---
const elJour = document.getElementById("jour"); // Cherche dans le HTML l'élément qui a l'id "jour" et le garde en mémoire (Finds the HTML element with id "jour" and saves it in memory)
const elArgent = document.getElementById("argent"); // Fait la même chose pour l'affichage de l'argent (Does the same for the money display)
const elStock = document.getElementById("stock"); // Fait la même chose pour l'affichage du stock (Does the same for the stock display)
const elMeteo = document.getElementById("meteo"); // Fait la même chose pour l'affichage de la météo (Does the same for the weather display)
const elJournal = document.getElementById("journal"); // Fait la même chose pour la zone de texte en bas (Does the same for the text area at the bottom)
const inputPrix = document.getElementById("prix-vente"); // Récupère la case où le joueur tape son prix (Gets the box where the player types their price)
const btnAcheter = document.getElementById("btn-acheter"); // Récupère le bouton d'achat de citrons (Gets the lemon buy button)
const btnJourSuivant = document.getElementById("btn-jour-suivant"); // Récupère le bouton pour lancer la journée (Gets the button to start the day)

// --- 3. LES FONCTIONS (THE FUNCTIONS) ---

// Fonction qui met à jour les chiffres visibles à l'écran (Function that updates the visible numbers on screen)
function mettreAJourEcran() { // Déclare une mini-machine nommée "mettreAJourEcran" qui ne prend rien en entrée (Declares a mini-machine named "mettreAJourEcran" that takes no input)
    elJour.textContent = jour; // Remplace le texte du HTML "jour" par la valeur de notre variable jour (Replaces the HTML "jour" text with the value of our jour variable)
    elArgent.textContent = argent; // Remplace le texte de l'argent à l'écran par notre argent réel (Replaces the money text on screen with our actual money)
    elStock.textContent = stock; // Remplace le texte du stock à l'écran par notre stock réel (Replaces the stock text on screen with our actual stock)
    elMeteo.textContent = meteoActuelle; // Met à jour le texte de la météo à l'écran (Updates the weather text on screen)
} // Ferme la mini-machine mettreAJourEcran (Closes the mettreAJourEcran mini-machine)
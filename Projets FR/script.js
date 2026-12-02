// --- 1. LES VARIABLES (THE VARIABLES) ---
let jour = 1; // Crée une boîte mémoire nommée "jour" et met le chiffre 1 dedans (Creates a memory box named "jour" and puts the number 1 inside)
let argent = 20; // Crée une boîte mémoire pour l'argent et met 20 dedans (Creates a memory box for money and puts 20 inside)
let stock = 0; // Crée une boîte mémoire pour le stock de citrons, qui commence à 0 (Creates a memory box for lemon stock, starting at 0)
let meteoActuelle = "Ensoleillé ☀️"; // Crée une boîte mémoire texte pour la météo du jour (Creates a text memory box for today's weather)
let aParasol = false; // Crée un interrupteur vrai/faux (booléen) réglé sur FAUX au départ car on n'a pas de parasol (Creates a true/false switch (boolean) set to FALSE at start because we have no umbrella)

// --- 2. RÉCUPÉRATION DES ÉLÉMENTS HTML (GETTING HTML ELEMENTS) ---
const elJour = document.getElementById("jour"); // Cherche dans le HTML l'élément qui a l'id "jour" et le garde en mémoire (Finds the HTML element with id "jour" and saves it in memory)
const elArgent = document.getElementById("argent"); // Fait la même chose pour l'affichage de l'argent (Does the same for the money display)
const elStock = document.getElementById("stock"); // Fait la même chose pour l'affichage du stock (Does the same for the stock display)
const elMeteo = document.getElementById("meteo"); // Fait la même chose pour l'affichage de la météo (Does the same for the weather display)
const elEquipement = document.getElementById("equipement"); // Récupère la zone qui affiche nos améliorations achetées (Gets the area displaying our purchased upgrades)
const elJournal = document.getElementById("journal"); // Fait la même chose pour la zone de texte en bas (Does the same for the text area at the bottom)
const inputPrix = document.getElementById("prix-vente"); // Récupère la case où le joueur tape son prix (Gets the box where the player types their price)
const btnAcheter = document.getElementById("btn-acheter"); // Récupère le bouton d'achat de citrons (Gets the lemon buy button)
const btnParasol = document.getElementById("btn-parasol"); // Récupère le nouveau bouton pour acheter le parasol (Gets the new button to buy the umbrella)
const btnJourSuivant = document.getElementById("btn-jour-suivant"); // Récupère le bouton pour lancer la journée (Gets the button to start the day)

// --- 3. LES FONCTIONS (THE FUNCTIONS) ---

// Fonction qui met à jour les chiffres visibles à l'écran (Function that updates the visible numbers on screen)
function mettreAJourEcran() { // Déclare une mini-machine nommée "mettreAJourEcran" (Declares a mini-machine named "mettreAJourEcran")
    elJour.textContent = jour; // Remplace le texte du HTML "jour" par la valeur de notre variable jour (Replaces the HTML "jour" text with the value of our jour variable)
    elArgent.textContent = argent; // Remplace le texte de l'argent à l'écran par notre argent réel (Replaces the money text on screen with our actual money)
    elStock.textContent = stock; // Remplace le texte du stock à l'écran par notre stock réel (Replaces the stock text on screen with our actual stock)
    elMeteo.textContent = meteoActuelle; // Met à jour le texte de la météo à l'écran (Updates the weather text on screen)
    if (aParasol === true) { // Vérifie SI l'interrupteur du parasol est sur VRAI (Checks IF the umbrella switch is set to TRUE)
        elEquipement.textContent = "Parasol ⛱️"; // Change le texte "Aucun" par "Parasol" à l'écran (Changes the text "Aucun" to "Parasol" on screen)
    } // Ferme la condition du parasol (Closes the umbrella condition)
} // Ferme la mini-machine mettreAJourEcran (Closes the mettreAJourEcran mini-machine)

// Fonction pour acheter un citron (Function to buy one lemon)
function acheterCitron() { // Déclare la mini-machine qui gère l'achat (Declares the mini-machine that handles buying)
    if (argent >= 1) { // Vérifie SI le joueur a au moins 1 euro dans sa poche (Checks IF the player has at least 1 euro in their pocket)
        argent = argent - 1; // Enlève 1 euro à l'argent du joueur (Subtracts 1 euro from the player's money)
        stock = stock + 1; // Ajoute 1 citron dans le stock du joueur (Adds 1 lemon to the player's stock)
        elJournal.textContent = "Tu as acheté 1 citron !"; // Écrit un message de confirmation en bas de l'écran (Writes a confirmation message at the bottom of the screen)
        mettreAJourEcran(); // Appelle l'autre mini-machine pour actualiser les chiffres affichés (Calls the other mini-machine to refresh displayed numbers)
    } else { // SINON, si le joueur n'a pas assez d'argent (ELSE, if the player doesn't have enough money)
        elJournal.textContent = "Pas assez d'argent !"; // Affiche un message d'erreur au joueur (Displays an error message to the player)
    } // Ferme la condition SI / SINON (Closes the IF / ELSE condition)
} // Ferme la mini-machine acheterCitron (Closes the acheterCitron mini-machine)

function acheterParasol() {
    if (argent >= 15 && aParasol === false) {
        argent = argent - 15;
        aParasol = true;
        btnParasol.disabled = true;
        btnParasol.textContent = "Parasol"
    }
}

// Fonction pour changer la météo au hasard (Function to change the weather randomly)
function genererMeteo() { // Déclare la mini-machine qui décide du temps qu'il fait (Declares the mini-machine that decides the weather)
    const hasard = Math.random(); // Tire un nombre décimal au hasard entre 0 et 1, par exemple 0.42 (Picks a random decimal number between 0 and 1, for example 0.42)
    if (hasard < 0.5) { // SI ce nombre est plus petit que 0.5, soit 50% de chance (IF this number is smaller than 0.5, meaning 50% chance)
        meteoActuelle = "Ensoleillé ☀️"; // Définit la météo sur Ensoleillé (Sets the weather to Sunny)
    } else { // SINON, pour les autres 50% de chance (ELSE, for the other 50% chance)
        meteoActuelle = "Pluvieux 🌧️"; // Définit la météo sur Pluvieux (Sets the weather to Rainy)
    } // Ferme la condition SI / SINON (Closes the IF / ELSE condition)
} // Ferme la mini-machine genererMeteo (Closes the genererMeteo mini-machine)

// Fonction principale qui simule une journée de vente (Main function that simulates a day of sales)
function passerAuJourSuivant() { // Déclare la mini-machine principale du jeu (Declares the main mini-machine of the game)
    const prix = Number(inputPrix.value); // Lit le texte dans la case prix et le transforme en vrai chiffre mathématique (Reads the text in the price box and turns it into a real math number)
    let clientsPotentiels = 10; // Définit qu'il y a 10 clients de base qui passent dans la rue (Sets that there are 10 base customers walking down the street)
    
    if (meteoActuelle === "Pluvieux 🌧️") { // Vérifie SI la météo est exactement égale à Pluvieux (Checks IF the weather is strictly equal to Rainy)
        clientsPotentiels = 4; // Réduit le nombre de clients à 4 car il pleut (Reduces the number of customers to 4 because it's raining)
    } // Ferme la condition météo (Closes the weather condition)
    
    if (prix > 4) { // Vérifie SI le joueur a mis un prix supérieur à 4 euros (Checks IF the player set a price higher than 4 euros)
        clientsPotentiels = Math.floor(clientsPotentiels / 2); // Divise les clients par 2 et arrondit à l'entier inférieur car c'est trop cher (Divides customers by 2 and rounds down because it's too expensive)
    } // Ferme la condition prix (Closes the price condition)
    
    // Calcule combien de verres on vend vraiment : le minimum entre les clients et notre stock (Calculates how many cups we actually sell: the minimum between customers and our stock)
    const ventes = Math.min(clientsPotentiels, stock); // Utilise Math.min pour ne pas vendre plus de citrons qu'on en possède (Uses Math.min so we don't sell more lemons than we own)
    const gains = ventes * prix; // Multiplie le nombre de ventes par le prix d'un verre pour avoir la recette (Multiplies number of sales by price per cup to get revenue)
    
    stock = stock - ventes; // Retire les citrons vendus de notre stock (Removes sold lemons from our stock)
    argent = argent + gains; // Ajoute l'argent gagné à notre porte-monnaie (Adds earned money to our wallet)
    jour = jour + 1; // Ajoute 1 au compteur de jours (Adds 1 to the day counter)
    
    elJournal.textContent = "Jour " + (jour - 1) + " terminé : " + ventes + " ventes pour " + gains + "€ !"; // Construit une phrase bilan et l'affiche (Builds a summary sentence and displays it)
    
    genererMeteo(); // Appelle la mini-machine météo pour préparer le temps de demain (Calls the weather mini-machine to prepare tomorrow's weather)
    mettreAJourEcran(); // Appelle la mini-machine d'affichage pour tout actualiser à l'écran (Calls the display mini-machine to refresh everything on screen)
} // Ferme la mini-machine passerAuJourSuivant (Closes the passerAuJourSuivant mini-machine)

// --- 4. LES ÉVÉNEMENTS / CLICS (EVENTS / CLICKS) ---
btnAcheter.addEventListener("click", acheterCitron); // Dit au bouton d'achat : "Quand on clique sur toi, lance la mini-machine acheterCitron" (Tells the buy button: "When clicked, run the acheterCitron mini-machine")
btnJourSuivant.addEventListener("click", passerAuJourSuivant); // Dit au bouton journée : "Quand on clique sur toi, lance passerAuJourSuivant" (Tells the day button: "When clicked, run passerAuJourSuivant")
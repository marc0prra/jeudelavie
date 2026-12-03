// Jeu de la vie de Conway, généré selon vos spécifications.

const LARGEUR = 30;
const HAUTEUR = 30;
const DELAI_MS = 200;

const plateau = document.getElementById("plateau");
const boutonLancer = document.getElementById("bouton-lancer");

let grille = creerGrille(LARGEUR, HAUTEUR);
let enMarche = false;
let minuteur = null;

// Crée une grille de cases mortes (false).
function creerGrille(largeur, hauteur) {
  const nouvelleGrille = [];
  for (let y = 0; y < hauteur; y++) {
    const ligne = [];
    for (let x = 0; x < largeur; x++) {
      ligne.push(false);
    }
    nouvelleGrille.push(ligne);
  }
  return nouvelleGrille;
}

// Remplit la grille au hasard : environ une case sur trois est vivante.
function remplirAuHasard() {
  for (let y = 0; y < HAUTEUR; y++) {
    for (let x = 0; x < LARGEUR; x++) {
      grille[y][x] = Math.random() < 0.3;
    }
  }
}

// Compte les voisines vivantes d'une case : en haut, en bas, à gauche, à droite.
function compterVoisins(grille, x, y) {
  const largeur = grille[0].length;
  const hauteur = grille.length;
  const directions = [
  [-1, -1], [0, -1], [1, -1],
  [-1,  0],          [1,  0],
  [-1,  1], [0,  1], [1,  1],
];
  let total = 0;
  for (const [dx, dy] of directions) {
    const voisinX = x + dx;
    const voisinY = y + dy;
    // Les cases hors de la grille sont considérées comme mortes.
    if (voisinX >= 0 && voisinX < largeur && voisinY >= 0 && voisinY < hauteur) {
      if (grille[voisinY][voisinX]) {
        total++;
      }
    }
  }
  return total;
}

// Applique les règles à une case : renvoie son état au tour suivant.
function prochainEtat(estVivante, voisins) {
  if (estVivante) {
    return voisins === 2 || voisins === 3;
  }
  return voisins === 3;
}

// Passe à la génération suivante : on parcourt la grille case par case.
function generationSuivante(grille) {
  const hauteur = grille.length;
  const largeur = grille[0].length;
  const nouvelleGrille = creerGrille(largeur, hauteur);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      nouvelleGrille[y][x] = prochainEtat(grille[y][x], compterVoisins(grille, x, y));
    }
  }
  return nouvelleGrille;
}

// Dessine la grille : une div par case, et un clic change l'état de la case.
function afficher() {
  plateau.innerHTML = "";
  plateau.style.gridTemplateColumns = `repeat(${LARGEUR}, 1fr)`;
  for (let y = 0; y < HAUTEUR; y++) {
    for (let x = 0; x < LARGEUR; x++) {
      const caseElement = document.createElement("div");
      caseElement.className = grille[y][x] ? "case vivante" : "case";
      caseElement.addEventListener("click", () => {
        grille[y][x] = !grille[y][x];
        afficher();
      });
      plateau.append(caseElement);
    }
  }
}

// Un tour de jeu : calcule la génération suivante, puis l'affiche.
function tour() {
  grille = generationSuivante(grille);
  afficher();
}

function lancer() {
  enMarche = true;
  boutonLancer.textContent = "⏸ Pause";
  minuteur = setInterval(tour, DELAI_MS);
}

function arreter() {
  enMarche = false;
  boutonLancer.textContent = "▶ Lancer";
  clearInterval(minuteur);
}

boutonLancer.addEventListener("click", () => {
  if (enMarche) {
    arreter();
  } else {
    lancer();
  }
});

// Démarrage : grille remplie au hasard, et le jeu se lance tout seul.
afficher();

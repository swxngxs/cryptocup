// === CONFIGURATION MAÎTRE ===
const WIN_RATE   = 0.3;   // probabilité de victoire (30%)
const BET_AMOUNT = 1.0;   // mise fixe
let balance      = 100.0; // solde fictif

// Éléments DOM
const cups      = document.querySelectorAll('.cup');
const balanceEl = document.getElementById('balance');
const msgEl     = document.getElementById('message');
const playBtn   = document.getElementById('playBtn');

// Met à jour l’affichage du solde
function updateBalance() {
  balanceEl.textContent = balance.toFixed(2);
}

// Lance une manche
function playRound() {
  if (balance < BET_AMOUNT) {
    msgEl.textContent = 'Solde insuffisant ! Déposez pour continuer.';
    return;
  }
  balance -= BET_AMOUNT;
  updateBalance();
  resetCups();

  // Détermine si le joueur gagne
  const win = Math.random() < WIN_RATE;
  const correct = win
    ? Math.floor(Math.random() * 3)
    : -1;

  cups.forEach(cup => {
    cup.onclick = () => reveal(cup, correct);
  });
}

// Révèle un coup
function reveal(cup, correct) {
  const idx = +cup.dataset.index;
  cup.classList.add('open');

  if (idx === correct) {
    balance += BET_AMOUNT * 2;
    msgEl.textContent = 'Bravo ! Vous avez gagné 🎉';
  } else {
    msgEl.textContent = 'Dommage… la balle était ailleurs 😈';
  }
  updateBalance();
  disableCups();
}

// Réinitialise l’état des coupes
function resetCups() {
  msgEl.textContent = '';
  cups.forEach(c => {
    c.classList.remove('open');
    c.onclick = null;
  });
}

// Désactive les clics après révélation
function disableCups() {
  cups.forEach(c => c.onclick = null);
}

// Événements
playBtn.addEventListener('click', playRound);

// Initialisation
updateBalance();

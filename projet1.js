// Détecter le clavier
window.addEventListener('keydown', function(e) {
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    const keyDiv = document.querySelector(`.key[data-key="${e.keyCode}"]`);

    if (!audio) return; // si pas de son pour cette touche

    audio.currentTime = 0; // rejouer immédiatement
    audio.play();

    keyDiv.classList.add('playing'); // ajouter animation
});

// Retirer l'animation après transition
const keys = document.querySelectorAll('.key');
keys.forEach(key => {
    key.addEventListener('transitionend', function() {
        key.classList.remove('playing');
    });
});

// Jouer le son au clic
keys.forEach(key => {
    key.addEventListener('click', function() {
        const keyCode = key.getAttribute('data-key');
        const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
        if (!audio) return;

        audio.currentTime = 0;
        audio.play();
        key.classList.add('playing');
    });
});

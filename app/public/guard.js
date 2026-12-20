// Garde de démarrage : affiche un message clair si le jeu ne démarre pas (réseau, fichier, erreur).
  (function () {
    function show(msg) {
      var b = document.getElementById('errBanner');
      if (!b || window.__deepmineStarted) return;
      b.hidden = false;
      b.textContent = msg + ' ';
      if (!b.querySelector('.reload')) {
        var btn = document.createElement('button');
        btn.className = 'b-secondary reload';
        btn.textContent = 'Recharger';
        btn.addEventListener('click', function () { location.reload(); });
        b.appendChild(btn);
      }
    }
    window.addEventListener('error', function (e) {
      if (!window.__deepmineStarted) show('Erreur au démarrage : ' + String((e.error && e.error.message) || e.message || 'inconnue').slice(0, 120) + '. Réessaie.');
    });
    window.addEventListener('unhandledrejection', function (e) {
      if (!window.__deepmineStarted) show('Erreur au démarrage : ' + String((e.reason && e.reason.message) || e.reason || 'inconnue').slice(0, 120) + '. Réessaie.');
    });
    setTimeout(function () {
      if (!window.__deepmineStarted) show('Pas de réseau ou fichier introuvable, réessaie.');
    }, 6000);
  })();

import { useEffect, useMemo, useRef, useState } from 'react';

const pads = [
  { id: 'green', label: 'Vert', colorClass: 'simon-pad-green' },
  { id: 'blue', label: 'Bleu', colorClass: 'simon-pad-blue' },
  { id: 'yellow', label: 'Jaune', colorClass: 'simon-pad-yellow' },
  { id: 'red', label: 'Rouge', colorClass: 'simon-pad-red' }
];

function getRandomPadId() {
  const randomIndex = Math.floor(Math.random() * pads.length);
  return pads[randomIndex].id;
}

export default function SimonGame({ onBackToCatalogue }) {
  const [sequence, setSequence] = useState([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activePadId, setActivePadId] = useState(null);
  const [isPlayingBack, setIsPlayingBack] = useState(false);
  const [status, setStatus] = useState('Prêt à lancer une nouvelle partie.');
  const [round, setRound] = useState(0);
  const [bestRound, setBestRound] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const timeoutRefs = useRef([]);

  const canPlayerInput = useMemo(
    () => sequence.length > 0 && !isPlayingBack && !isGameOver,
    [sequence.length, isPlayingBack, isGameOver]
  );

  function clearTimers() {
    timeoutRefs.current.forEach((timerId) => window.clearTimeout(timerId));
    timeoutRefs.current = [];
  }

  function flashPad(padId, duration = 420) {
    setActivePadId(padId);
    const timerId = window.setTimeout(() => {
      setActivePadId((currentId) => (currentId === padId ? null : currentId));
    }, duration);
    timeoutRefs.current.push(timerId);
  }

  function resetGameState(message = 'Prêt à lancer une nouvelle partie.') {
    clearTimers();
    setSequence([]);
    setPlayerIndex(0);
    setActivePadId(null);
    setIsPlayingBack(false);
    setRound(0);
    setIsGameOver(false);
    setStatus(message);
  }

  function startNewGame() {
    clearTimers();
    setSequence([getRandomPadId()]);
    setPlayerIndex(0);
    setRound(1);
    setIsGameOver(false);
    setStatus('Regardez bien la séquence du niveau 1.');
  }

  function handlePlayerInput(padId) {
    if (!canPlayerInput) {
      return;
    }

    const expectedPadId = sequence[playerIndex];
    flashPad(padId, 260);

    if (padId !== expectedPadId) {
      const reachedRound = Math.max(round - 1, 0);
      setBestRound((currentBest) => Math.max(currentBest, reachedRound));
      setIsGameOver(true);
      setStatus(`Erreur. Vous avez atteint le niveau ${reachedRound}. Recommencez pour repartir de zéro.`);
      return;
    }

    const nextIndex = playerIndex + 1;

    if (nextIndex === sequence.length) {
      setBestRound((currentBest) => Math.max(currentBest, round));
      setPlayerIndex(0);
      setStatus(`Bravo. Niveau ${round} validé. Préparation du niveau ${round + 1}.`);

      const timerId = window.setTimeout(() => {
        setSequence((currentSequence) => [...currentSequence, getRandomPadId()]);
        setRound((currentRound) => currentRound + 1);
      }, 700);
      timeoutRefs.current.push(timerId);
      return;
    }

    setPlayerIndex(nextIndex);
    setStatus(`Bonne réponse. Entrez l'élément ${nextIndex + 1} sur ${sequence.length}.`);
  }

  useEffect(() => {
    if (sequence.length === 0 || isGameOver) {
      return undefined;
    }

    clearTimers();
    setIsPlayingBack(true);
    setPlayerIndex(0);
    setStatus(`Lecture de la séquence du niveau ${round}.`);
    setActivePadId(null);

    sequence.forEach((padId, index) => {
      const activateTimer = window.setTimeout(() => {
        setActivePadId(padId);
      }, index * 700 + 220);

      const deactivateTimer = window.setTimeout(() => {
        setActivePadId((currentId) => (currentId === padId ? null : currentId));
      }, index * 700 + 540);

      timeoutRefs.current.push(activateTimer, deactivateTimer);
    });

    const endTimer = window.setTimeout(() => {
      setIsPlayingBack(false);
      setStatus(`À vous de jouer. Reproduisez la séquence de ${sequence.length} case${sequence.length > 1 ? 's' : ''}.`);
    }, sequence.length * 700 + 620);

    timeoutRefs.current.push(endTimer);

    return () => {
      clearTimers();
    };
  }, [sequence, round, isGameOver]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  return (
    <main className="game-page section">
      <section className="game-shell">
        <div className="game-header-row">
          <div>
            <p className="eyebrow">Jeu actif</p>
            <h1>Simon</h1>
            <p className="game-subtitle">
              Observez une séquence de 4 cases colorées puis reproduisez-la. À chaque réussite,
              une nouvelle case s’ajoute : le jeu est infini tant que vous ne vous trompez pas.
            </p>
          </div>

          <div className="game-actions-top">
            <button type="button" className="secondary-button" onClick={startNewGame}>
              Nouvelle partie
            </button>
            <button type="button" className="back-button" onClick={onBackToCatalogue}>
              Retour au catalogue
            </button>
          </div>
        </div>

        <section className="simon-layout" aria-label="Zone de jeu du Simon">
          <aside className="simon-sidebar">
            <div className="memory-stat-card">
              <span className="meta-label">Niveau actuel</span>
              <span className="memory-stat-value">{round}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Meilleur niveau</span>
              <span className="memory-stat-value">{bestRound}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Séquence</span>
              <span className="memory-stat-text">
                {sequence.length > 0 ? `${sequence.length} case${sequence.length > 1 ? 's' : ''}` : 'Aucune'}
              </span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Phase</span>
              <span className="memory-stat-text">
                {isGameOver
                  ? 'Partie terminée'
                  : isPlayingBack
                    ? 'Observation'
                    : canPlayerInput
                      ? 'Reproduction'
                      : 'En attente'}
              </span>
            </div>
          </aside>

          <section className="simon-board-panel">
            <div className="memory-board-head">
              <h2>Plateau Simon</h2>
              <p className="memory-live-status" aria-live="polite">
                {status}
              </p>
            </div>

            <div className="simon-grid" role="group" aria-label="Plateau du Simon à quatre cases">
              {pads.map((pad) => {
                const isActive = activePadId === pad.id;
                return (
                  <button
                    key={pad.id}
                    type="button"
                    className={`simon-pad ${pad.colorClass} ${isActive ? 'is-active' : ''}`}
                    onClick={() => handlePlayerInput(pad.id)}
                    disabled={!canPlayerInput}
                    aria-label={`Case ${pad.label}`}
                  >
                    <span className="simon-pad-label">{pad.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="simon-controls">
              <button type="button" onClick={startNewGame}>
                {sequence.length === 0 || isGameOver ? 'Lancer une partie' : 'Recommencer'}
              </button>
              <p className="catalogue-helper-text simon-helper-text">
                Pendant la lecture, les boutons sont désactivés pour éviter les erreurs involontaires.
              </p>
            </div>
          </section>
        </section>
      </section>
    </main>
  );
}

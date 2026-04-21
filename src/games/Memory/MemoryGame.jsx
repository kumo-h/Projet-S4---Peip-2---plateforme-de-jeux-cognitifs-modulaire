import { useEffect, useMemo, useState } from 'react';
import {
  computeScore,
  createDeck,
  getCardLayout,
  getGridColumns,
  getMemorySettings
} from './memoryUtils.js';

export default function MemoryGame({ onBackToCatalogue }) {
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState(() => createDeck(1));
  const [firstChoiceId, setFirstChoiceId] = useState(null);
  const [secondChoiceId, setSecondChoiceId] = useState(null);
  const [turns, setTurns] = useState(0);
  const [mismatchCount, setMismatchCount] = useState(0);
  const [isResolving, setIsResolving] = useState(false);
  const [announcement, setAnnouncement] = useState('Choisissez une première carte.');
  const [roundComplete, setRoundComplete] = useState(false);
  const [lastScore, setLastScore] = useState(0);

  const settings = useMemo(() => getMemorySettings(level), [level]);
  const gridColumns = useMemo(() => getGridColumns(settings.pairCount), [settings.pairCount]);
  const cardLayout = useMemo(() => getCardLayout(settings.pairCount), [settings.pairCount]);

  function startRound(nextLevel) {
    setLevel(nextLevel);
    setCards(createDeck(nextLevel));
    setFirstChoiceId(null);
    setSecondChoiceId(null);
    setTurns(0);
    setMismatchCount(0);
    setIsResolving(false);
    setRoundComplete(false);
    setLastScore(0);
    setAnnouncement('Nouvelle manche prête. Choisissez une première carte.');
  }

  function handleCardSelect(cardId) {
    if (isResolving || roundComplete) {
      return;
    }

    const clickedCard = cards.find((card) => card.id === cardId);

    if (!clickedCard || clickedCard.isMatched || clickedCard.isFlipped) {
      return;
    }

    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId ? { ...card, isFlipped: true } : card
      )
    );

    if (!firstChoiceId) {
      setFirstChoiceId(cardId);
      setAnnouncement(`Première carte choisie : ${clickedCard.label}. Sélectionnez une deuxième carte.`);
      return;
    }

    if (firstChoiceId === cardId) {
      return;
    }

    setSecondChoiceId(cardId);
    setTurns((currentTurns) => currentTurns + 1);
    setAnnouncement('Deux cartes sélectionnées. Vérification en cours.');
  }

  useEffect(() => {
    if (!firstChoiceId || !secondChoiceId) {
      return undefined;
    }

    const firstCard = cards.find((card) => card.id === firstChoiceId);
    const secondCard = cards.find((card) => card.id === secondChoiceId);

    if (!firstCard || !secondCard) {
      return undefined;
    }

    setIsResolving(true);

    if (firstCard.pairId === secondCard.pairId) {
      setCards((currentCards) =>
        currentCards.map((card) =>
          card.pairId === firstCard.pairId ? { ...card, isMatched: true } : card
        )
      );
      setAnnouncement(`Bonne paire trouvée : ${firstCard.label}.`);
      setFirstChoiceId(null);
      setSecondChoiceId(null);
      setIsResolving(false);
      return undefined;
    }

    setMismatchCount((currentCount) => currentCount + 1);
    setAnnouncement('Mauvaise paire. Les cartes vont se retourner.');

    const timeoutId = window.setTimeout(() => {
      setCards((currentCards) =>
        currentCards.map((card) =>
          card.id === firstChoiceId || card.id === secondChoiceId
            ? { ...card, isFlipped: false }
            : card
        )
      );
      setFirstChoiceId(null);
      setSecondChoiceId(null);
      setIsResolving(false);
      setAnnouncement('Essayez une autre combinaison.');
    }, settings.mismatchPreviewMs);

    return () => window.clearTimeout(timeoutId);
  }, [cards, firstChoiceId, secondChoiceId, settings.mismatchPreviewMs]);

  useEffect(() => {
    if (cards.length === 0) {
      return;
    }

    const allMatched = cards.every((card) => card.isMatched);

    if (!allMatched) {
      return;
    }

    const score = computeScore({
      level,
      turns,
      pairCount: settings.pairCount,
      mismatchCount
    });

    setLastScore(score);
    setRoundComplete(true);
    setAnnouncement(`Manche terminée. Score : ${score}. Vous pouvez passer au niveau suivant.`);
  }, [cards, level, mismatchCount, settings.pairCount, turns]);

  return (
    <main className="game-page section">
      <section className="game-shell">
        <div className="game-header-row">
          <div>
            <p className="eyebrow">Jeu actif</p>
            <h1>Memory</h1>
            <p className="game-subtitle">
              Retrouve toutes les paires. La difficulté augmente avec le nombre de cartes, la ressemblance
              visuelle des symboles et la vitesse à laquelle les mauvaises paires disparaissent.
            </p>
          </div>

          <div className="game-actions-top">
            <button type="button" className="secondary-button" onClick={() => startRound(level)}>
              Recommencer ce niveau
            </button>
            <button type="button" className="back-button" onClick={onBackToCatalogue}>
              Retour au catalogue
            </button>
          </div>
        </div>

        <section className="memory-layout" aria-label="Zone de jeu du Memory">
          <aside className="memory-sidebar">
            <div className="memory-stat-card">
              <span className="meta-label">Niveau</span>
              <span className="memory-stat-value">{level}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Paires</span>
              <span className="memory-stat-value">{settings.pairCount}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Coups</span>
              <span className="memory-stat-value">{turns}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Erreurs</span>
              <span className="memory-stat-value">{mismatchCount}</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Temps erreur</span>
              <span className="memory-stat-value">{settings.mismatchPreviewMs} ms</span>
            </div>
            <div className="memory-stat-card">
              <span className="meta-label">Famille visuelle</span>
              <span className="memory-stat-text">{settings.familyName}</span>
            </div>
          </aside>

          <section className="memory-board-panel">
            <div className="memory-board-head">
              <h2>Plateau</h2>
              <p className="memory-live-status" aria-live="polite">
                {announcement}
              </p>
            </div>

            <div
              className="memory-grid"
              style={{
                '--memory-columns': gridColumns,
                '--memory-card-min-height': `${cardLayout.minHeight}px`,
                '--memory-card-font-size': cardLayout.fontSize,
                '--memory-grid-gap': cardLayout.gap
              }}
              role="grid"
              aria-label="Grille de cartes du Memory"
            >
              {cards.map((card) => {
                const isVisible = card.isFlipped || card.isMatched;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={card.isMatched ? 'memory-card matched' : 'memory-card'}
                    onClick={() => handleCardSelect(card.id)}
                    disabled={isResolving || card.isMatched || card.isFlipped || roundComplete}
                    aria-label={
                      isVisible
                        ? `Carte ${card.label}`
                        : 'Carte cachée'
                    }
                    aria-pressed={isVisible}
                  >
                    <span className="memory-card-face memory-card-front" aria-hidden={!isVisible}>
                      {isVisible ? card.symbol : '?'}
                    </span>
                    <span className="sr-only">{isVisible ? card.label : 'Carte cachée'}</span>
                  </button>
                );
              })}
            </div>

            {roundComplete ? (
              <div className="memory-win-panel" role="status" aria-live="polite">
                <h2>Bravo, manche terminée !</h2>
                <p>Score obtenu : <strong>{lastScore}</strong></p>
                <p>
                  Niveau suivant : <strong>{level + 1}</strong>
                </p>
                <div className="memory-win-actions">
                  <button type="button" onClick={() => startRound(level + 1)}>
                    Niveau suivant
                  </button>
                  <button type="button" className="secondary-button" onClick={() => startRound(level)}>
                    Rejouer ce niveau
                  </button>
                </div>
              </div>
            ) : null}
          </section>
        </section>
      </section>
    </main>
  );
}

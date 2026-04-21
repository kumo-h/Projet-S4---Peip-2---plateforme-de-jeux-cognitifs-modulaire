import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProjectSection from './components/ProjectSection.jsx';
import Footer from './components/Footer.jsx';
import CataloguePage from './pages/CataloguePage.jsx';
import GamePage from './pages/GamePage.jsx';

const objectives = [
  'Concevoir une plateforme web modulaire de jeux cognitifs.',
  'Proposer une première version fonctionnelle avec une page de présentation, un catalogue et un jeu Memory.',
  'Prévoir une montée en difficulté progressive pour maintenir l’intérêt de l’utilisateur.',
  'Construire une base de code claire, simple et évolutive.'
];

const scope = [
  'Page d’accueil présentant le projet et ses objectifs.',
  'Catalogue de jeux affichant les jeux disponibles et leur état.',
  'Premier mini-jeu : Memory.',
  'Architecture modulaire permettant d’ajouter de nouveaux jeux facilement.',
  'Interface responsive utilisable sur ordinateur et mobile.'
];

const futureGames = [
  'Simon',
  'Jeu d’ordre de tuiles',
  'Mémorisation de suites de lettres/chiffres',
  'Calcul mental',
  'Lecture rapide'
];

function HomePage({ onNavigate }) {
  return (
    <main>
      <Hero onNavigate={onNavigate} />

      <section className="content-grid section">
        <ProjectSection
          title="Notre projet"
          text="Nous développons une application web de jeux cognitifs modulaires. L’idée est de proposer des jeux courts, accessibles et progressifs afin de stimuler la mémoire, l’attention et la rapidité de traitement."
        />

        <ProjectSection
          title="Public visé"
          text="La plateforme s’adresse aux adolescents, aux adultes et à toute personne souhaitant entraîner son cerveau tout en se divertissant."
        />
      </section>

      <section className="section card-list-section">
        <h2>Objectifs de la première version</h2>
        <div className="card-list">
          {objectives.map((objective) => (
            <article className="info-card" key={objective}>
              <p>{objective}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-highlight">
        <div>
          <h2>Périmètre fonctionnel</h2>
          <ul>
            {scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Choix techniques</h2>
          <ul>
            <li>React pour l’architecture par composants.</li>
            <li>Vite pour un démarrage rapide et une configuration légère.</li>
            <li>Git et GitHub pour le versionnement.</li>
            <li>GitHub Pages pour le déploiement de la version web.</li>
          </ul>
        </div>
      </section>

      <section className="section card-list-section">
        <h2>Évolutions envisagées</h2>
        <div className="card-list small-cards">
          {futureGames.map((game) => (
            <article className="info-card" key={game}>
              <h3>{game}</h3>
              <p>Jeu prioritaire pour enrichir progressivement le catalogue.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeGameId, setActiveGameId] = useState(null);

  function handleNavigate(pageName) {
    setCurrentPage(pageName);
  }

  function handlePlayGame(gameSlug) {
    setActiveGameId(gameSlug);
    setCurrentPage('game');
  }

  return (
    <div className="app-shell">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'home' ? <HomePage onNavigate={handleNavigate} /> : null}
      {currentPage === 'catalogue' ? (
        <CataloguePage onNavigate={handleNavigate} onPlayGame={handlePlayGame} />
      ) : null}
      {currentPage === 'game' ? (
        <GamePage activeGameId={activeGameId} onNavigate={handleNavigate} />
      ) : null}

      <Footer />
    </div>
  );
}

export default App;

function Header({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <div>
        <p className="brand">CogniPlay</p>
        <p className="tagline">Plateforme de jeux cognitifs modulaires</p>
      </div>

      <nav>
        <button
          type="button"
          className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
          onClick={() => onNavigate('home')}
        >
          Accueil
        </button>
        <button
          type="button"
          className={currentPage === 'catalogue' ? 'nav-link active' : 'nav-link'}
          onClick={() => onNavigate('catalogue')}
        >
          Catalogue
        </button>
      </nav>
    </header>
  );
}

export default Header;

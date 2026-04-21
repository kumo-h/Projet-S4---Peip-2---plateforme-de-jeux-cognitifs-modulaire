import { useState } from 'react';

const initialForm = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  category: '',
  difficulty: '',
  players: '1 joueur'
};

export default function AddGameForm({ onAddGame }) {
  const [formData, setFormData] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newGame = {
      title: formData.title.trim(),
      shortDescription: formData.shortDescription.trim(),
      fullDescription: formData.fullDescription.trim(),
      category: formData.category.trim(),
      difficulty: formData.difficulty.trim(),
      players: formData.players.trim() || '1 joueur'
    };

    const missingField = Object.values(newGame).some((value) => value === '');

    if (missingField) {
      alert('Merci de remplir tous les champs avant d’ajouter un jeu.');
      return;
    }

    onAddGame(newGame);
    setFormData(initialForm);
  }

  return (
    <section className="catalogue-panel form-panel">
      <p className="catalogue-label">Ajouter un jeu</p>
      <h2>Préparer un futur module</h2>
      <p className="form-intro">
        Ce formulaire permet d’ajouter une fiche au catalogue sans coder le jeu pour l’instant.
      </p>

      <form className="add-game-form" onSubmit={handleSubmit}>
        <label>
          Nom du jeu
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Exemple : Sudoku"
          />
        </label>

        <label>
          Description courte
          <input
            type="text"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            placeholder="Phrase affichée dans la carte"
          />
        </label>

        <label>
          Description détaillée
          <textarea
            name="fullDescription"
            value={formData.fullDescription}
            onChange={handleChange}
            placeholder="Règles, principe, intérêt cognitif..."
            rows="4"
          />
        </label>

        <div className="form-row">
          <label>
            Catégorie
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Mémoire"
            />
          </label>

          <label>
            Difficulté
            <input
              type="text"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              placeholder="Progressive"
            />
          </label>
        </div>

        <label>
          Nombre de joueurs
          <input
            type="text"
            name="players"
            value={formData.players}
            onChange={handleChange}
            placeholder="1 joueur"
          />
        </label>

        <button className="submit-button" type="submit">
          Ajouter au catalogue
        </button>
      </form>
    </section>
  );
}

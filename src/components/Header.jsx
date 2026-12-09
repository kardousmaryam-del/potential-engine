import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../reducers/uiReducer';

const Header = () => {
  const items = useSelector((state) => state.tasks.items);
  const theme = useSelector((state) => state.ui.theme);
  const dispatch = useDispatch();

  const totalTaches = items.length;
  const tachesRestantes = items.filter((task) => !task.terminee).length;

  return (
    <header className="en-tete">
      <div>
        <h1>Casablanca Tech Hub</h1>
        <p>Tableau de suivi des tâches avec Redux Toolkit</p>
      </div>

      <div className="en-tete-actions">
        <span className="badge-stats">
          {tachesRestantes} restante(s) / {totalTaches} au total
        </span>

        <button
          type="button"
          className="bouton-theme"
          onClick={() => dispatch(toggleTheme())}
        >
          {theme === 'light' ? 'Mode Sombre' : 'Mode Clair'}
        </button>
      </div>
    </header>
  );
};

export default Header;

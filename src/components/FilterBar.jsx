import { useSelector, useDispatch } from 'react-redux';
import { markAllDone, clearCompleted } from '../reducers/tasksReducer';
import {
  setStatusFilter,
  setSearchQuery,
  resetFilters
} from '../reducers/uiReducer';

const FILTRES_STATUT = [
  { valeur: 'ALL', libelle: 'Toutes' },
  { valeur: 'ACTIVE', libelle: 'Actives' },
  { valeur: 'DONE', libelle: 'Terminées' }
];

const FilterBar = () => {
  const statusFilter = useSelector((state) => state.ui.statusFilter);
  const searchQuery = useSelector((state) => state.ui.searchQuery);
  const dispatch = useDispatch();

  return (
    <section className="barre-filtres">
      <div className="groupe-recherche">
        <input
          type="text"
          className="champ-recherche"
          placeholder="Rechercher une tâche..."
          value={searchQuery}
          onChange={(event) => dispatch(setSearchQuery(event.target.value))}
        />

        <div className="boutons-statut">
          {FILTRES_STATUT.map((filtre) => (
            <button
              key={filtre.valeur}
              type="button"
              className={
                statusFilter === filtre.valeur
                  ? 'bouton-filtre actif'
                  : 'bouton-filtre'
              }
              onClick={() => dispatch(setStatusFilter(filtre.valeur))}
            >
              {filtre.libelle}
            </button>
          ))}
        </div>
      </div>

      <div className="groupe-actions-globales">
        <button
          type="button"
          className="bouton bouton-secondaire"
          onClick={() => dispatch(markAllDone())}
        >
          Tout terminer
        </button>

        <button
          type="button"
          className="bouton bouton-danger"
          onClick={() => dispatch(clearCompleted())}
        >
          Supprimer terminées
        </button>

        <button
          type="button"
          className="bouton bouton-neutre"
          onClick={() => dispatch(resetFilters())}
        >
          Réinitialiser filtres
        </button>
      </div>
    </section>
  );
};

export default FilterBar;

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../reducers/tasksReducer';

const TaskForm = () => {
  const [titre, setTitre] = useState('');
  const [priorite, setPriorite] = useState('Moyenne');
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const titreNettoye = titre.trim();

    if (!titreNettoye) {
      return;
    }

    dispatch(addTask(titreNettoye, priorite));
    setTitre('');
    setPriorite('Moyenne');
  };

  return (
    <form className="formulaire-tache" onSubmit={handleSubmit}>
      <input
        type="text"
        className="champ-texte"
        placeholder="Nouvelle tâche technique..."
        value={titre}
        onChange={(event) => setTitre(event.target.value)}
      />

      <select
        className="select-priorite"
        value={priorite}
        onChange={(event) => setPriorite(event.target.value)}
      >
        <option value="Haute">Priorité Haute</option>
        <option value="Moyenne">Priorité Moyenne</option>
        <option value="Basse">Priorité Basse</option>
      </select>

      <button type="submit" className="bouton bouton-principal">
        Ajouter
      </button>
    </form>
  );
};

export default TaskForm;

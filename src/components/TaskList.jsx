import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

const TaskList = () => {
  const items = useSelector((state) => state.tasks.items);
  const statusFilter = useSelector((state) => state.ui.statusFilter);
  const searchQuery = useSelector((state) => state.ui.searchQuery);

  const termeRecherche = searchQuery.trim().toLowerCase();

  const tachesFiltrees = items.filter((task) => {
    const correspondStatut =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && !task.terminee) ||
      (statusFilter === 'DONE' && task.terminee);

    const correspondRecherche = task.titre
      .toLowerCase()
      .includes(termeRecherche);

    return correspondStatut && correspondRecherche;
  });

  if (tachesFiltrees.length === 0) {
    return (
      <div className="etat-vide">
        Aucune tâche ne correspond aux critères sélectionnés.
      </div>
    );
  }

  return (
    <ul className="liste-taches">
      {tachesFiltrees.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;

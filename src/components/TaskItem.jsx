import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from '../reducers/tasksReducer';

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <li className={task.terminee ? 'element-tache terminee' : 'element-tache'}>
      <label className="tache-contenu">
        <input
          type="checkbox"
          checked={task.terminee}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        <span className="tache-titre">{task.titre}</span>
      </label>

      <div className="tache-meta">
        <span className={`badge-priorite priorite-${task.priorite.toLowerCase()}`}>
          {task.priorite}
        </span>

        <button
          type="button"
          className="bouton-supprimer"
          onClick={() => dispatch(deleteTask(task.id))}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
};

export default TaskItem;

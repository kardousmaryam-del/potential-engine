// Types d'actions
export const ADD_TASK = 'tasks/addTask';
export const TOGGLE_TASK = 'tasks/toggleTask';
export const DELETE_TASK = 'tasks/deleteTask';
export const MARK_ALL_DONE = 'tasks/markAllDone';
export const CLEAR_COMPLETED = 'tasks/clearCompleted';

// Créateurs d'actions AVEC payload
export const addTask = (titre, priorite) => ({
  type: ADD_TASK,
  payload: {
    id: Date.now(),
    titre,
    priorite,
    terminee: false
  }
});

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: id
});

// Créateurs d'actions SANS payload
export const markAllDone = () => ({
  type: MARK_ALL_DONE
});

export const clearCompleted = () => ({
  type: CLEAR_COMPLETED
});

// État initial
const initialTasksState = {
  items: [
    {
      id: 1,
      titre: 'Configurer le store Redux Toolkit',
      priorite: 'Haute',
      terminee: true
    },
    {
      id: 2,
      titre: 'Créer les composants Header et FilterBar',
      priorite: 'Moyenne',
      terminee: false
    },
    {
      id: 3,
      titre: 'Vérifier les actions dans Redux DevTools',
      priorite: 'Haute',
      terminee: false
    }
  ]
};

// Reducer pur avec immutabilité stricte
export const tasksReducer = (state = initialTasksState, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        items: [...state.items, action.payload]
      };

    case TOGGLE_TASK:
      return {
        ...state,
        items: state.items.map((task) =>
          task.id === action.payload
            ? { ...task, terminee: !task.terminee }
            : task
        )
      };

    case DELETE_TASK:
      return {
        ...state,
        items: state.items.filter((task) => task.id !== action.payload)
      };

    case MARK_ALL_DONE:
      return {
        ...state,
        items: state.items.map((task) => ({
          ...task,
          terminee: true
        }))
      };

    case CLEAR_COMPLETED:
      return {
        ...state,
        items: state.items.filter((task) => !task.terminee)
      };

    default:
      return state;
  }
};

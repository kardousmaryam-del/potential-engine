// Types d'actions
export const TOGGLE_THEME = 'ui/toggleTheme';
export const SET_STATUS_FILTER = 'ui/setStatusFilter';
export const SET_SEARCH_QUERY = 'ui/setSearchQuery';
export const RESET_FILTERS = 'ui/resetFilters';

// Créateurs d'actions SANS payload
export const toggleTheme = () => ({
  type: TOGGLE_THEME
});

export const resetFilters = () => ({
  type: RESET_FILTERS
});

// Créateurs d'actions AVEC payload
export const setStatusFilter = (status) => ({
  type: SET_STATUS_FILTER,
  payload: status
});

export const setSearchQuery = (query) => ({
  type: SET_SEARCH_QUERY,
  payload: query
});

// État initial
const initialUiState = {
  theme: 'light',
  statusFilter: 'ALL',
  searchQuery: ''
};

// Reducer pur
export const uiReducer = (state = initialUiState, action) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
      };

    case SET_STATUS_FILTER:
      return {
        ...state,
        statusFilter: action.payload
      };

    case SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };

    case RESET_FILTERS:
      return {
        ...state,
        statusFilter: 'ALL',
        searchQuery: ''
      };

    default:
      return state;
  }
};

import { configureStore } from '@reduxjs/toolkit';
import { tasksReducer } from '../reducers/tasksReducer';
import { uiReducer } from '../reducers/uiReducer';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    ui: uiReducer
  }
});

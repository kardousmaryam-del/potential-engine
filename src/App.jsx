import { useSelector } from 'react-redux';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const theme = useSelector((state) => state.ui.theme);

  return (
    <div className={`page-wrapper ${theme}`}>
      <div className="conteneur-application">
        <Header />

        <main className="contenu-principal">
          <TaskForm />
          <FilterBar />
          <TaskList />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;

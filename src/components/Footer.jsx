import { useSelector } from 'react-redux';

const Footer = () => {
  const items = useSelector((state) => state.tasks.items);
  const statusFilter = useSelector((state) => state.ui.statusFilter);
  const theme = useSelector((state) => state.ui.theme);

  const total = items.length;
  const terminees = items.filter((task) => task.terminee).length;
  const pourcentage = total === 0 ? 0 : Math.round((terminees / total) * 100);

  return (
    <footer className="pied-page">
      <span>
        Progression : <strong>{terminees}/{total}</strong> ({pourcentage}%)
      </span>
      <span>Filtre actif : <strong>{statusFilter}</strong></span>
      <span>Thème : <strong>{theme}</strong></span>
    </footer>
  );
};

export default Footer;

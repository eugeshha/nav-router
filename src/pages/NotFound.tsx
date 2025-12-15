import { Link } from 'react-router-dom';

/** Страница 404 для несуществующих маршрутов. */
const NotFound = () => {
  return (
    <div className="page">
      <div className="page-card">
        <h1 className="page-title">404</h1>
        <p className="page-content">Страница не найдена</p>
        <Link to="/" className="page-link">
          На главную
        </Link>
      </div>
    </div>
  );
};

export default NotFound;


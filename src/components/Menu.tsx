import { NavLink } from 'react-router-dom';
import './Menu.css';

/** Компонент навигационного меню с подсветкой активного пункта. */
const Menu = () => {
  return (
    <nav className="menu">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `menu__item ${isActive ? 'menu__item-active' : ''}`
        }
        end
      >
        Главная
      </NavLink>
      <NavLink
        to="/drift"
        className={({ isActive }) =>
          `menu__item ${isActive ? 'menu__item-active' : ''}`
        }
      >
        Дрифт-такси
      </NavLink>
      <NavLink
        to="/timeattack"
        className={({ isActive }) =>
          `menu__item ${isActive ? 'menu__item-active' : ''}`
        }
      >
        Time Attack
      </NavLink>
      <NavLink
        to="/forza"
        className={({ isActive }) =>
          `menu__item ${isActive ? 'menu__item-active' : ''}`
        }
      >
        Forza Karting
      </NavLink>
    </nav>
  );
};

export default Menu;


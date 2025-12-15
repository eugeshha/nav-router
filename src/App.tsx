import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Home from './pages/Home';
import Drift from './pages/Drift';
import TimeAttack from './pages/TimeAttack';
import Forza from './pages/Forza';
import NotFound from './pages/NotFound';
import './App.css';

/** Главный компонент приложения с настройкой роутинга. */
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drift" element={<Drift />} />
          <Route path="/timeattack" element={<TimeAttack />} />
          <Route path="/forza" element={<Forza />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

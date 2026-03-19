import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Accueil from './Accueil';
import Apropos from './Apropos';
import Connexion from './Connexion';

function App() {
  return (
    <div>
      <h1 className="titre">Notre Application React</h1>

      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/apropos" style={{ marginLeft: '15px' }}>À propos</Link>
      </nav>

      <div className="content">
        <Connexion />

        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/apropos" element={<Apropos />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
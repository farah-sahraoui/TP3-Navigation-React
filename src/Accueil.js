import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';

function Accueil() {
  return (
    <div>
      <h2>Page d'accueil</h2>
      <p>Bienvenue sur notre application React</p>

      <Logo />
      <LecteurAudio />
      <ListeTaches />
    </div>
  );
}

export default Accueil;
import { useState } from 'react';

function Connexion() {
  const [connecte, setConnecte] = useState(false);

  return (
    <div style={{ margin: '20px', padding: '15px', border: '1px solid #ccc' }}>
      <h3>État de connexion :</h3>
      {connecte ? (
        <p style={{ color: 'green' }}> Vous êtes connecté</p>
      ) : (
        <p style={{ color: 'red' }}> Vous êtes déconnecté</p>
      )}
      <button
        onClick={() => setConnecte(!connecte)}
        style={{ padding: '8px 15px', cursor: 'pointer' }}
      >
        {connecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}

export default Connexion;
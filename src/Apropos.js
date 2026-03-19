function Apropos() {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h2> À propos de nous</h2>
      <p>Cette application a été créée pour apprendre React Router</p>
      <p>Version: 1.0.0</p>
      <p>Date de création: {new Date().toLocaleDateString()}</p>
    </div>
  );
}

export default Apropos;
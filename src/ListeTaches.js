function ListeTaches() {
  const taches = [
    { id: 1, titre: "Apprendre React Router", priorite: "Haute" },
    { id: 2, titre: "Créer une navigation", priorite: "Moyenne" },
    { id: 3, titre: "Tester le rendu conditionnel", priorite: "Basse" },
    { id: 4, titre: "Ajouter des médias", priorite: "Haute" }
  ];

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Liste des tâches à faire :</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {taches.map((tache) => (
          <li
            key={tache.id}
            style={{
              padding: '8px',
              margin: '5px 0',
              backgroundColor: tache.priorite === 'Haute' ? '#ffebee' : '#f5f5f5',
              borderLeft: tache.priorite === 'Haute' ? '4px solid red' : '4px solid gray'
            }}
          >
            <strong>{tache.titre}</strong> - Priorité: {tache.priorite}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeTaches;
import PlayersList from "./components/PlayersList";

function App() {
  return (
    <div className="app">
      {/* Titre principal */}
      <h1 className="main-title">
        FIFA LEGENDS COLLECTION
      </h1>

      {/* Description */}
      <p className="description">
        Découvrez une collection futuriste exclusive inspirée par les plus
        grandes légendes du football de tous les temps. Des vainqueurs
        emblématiques du Ballon d'Or aux superstars du football moderne,
        chaque carte de joueur a été conçue avec une esthétique immersive
        à la FIFA Ultimate Team, des effets holographiques, des animations
        dynamiques et des visuels dignes des plus grandes compétitions.
      </p>

      <p className="description">
        Ce projet React met en avant un design d'interface moderne, des
        composants réutilisables, des animations avancées avec Framer Motion,
        des systèmes de recherche et de filtrage dynamiques, ainsi qu'une
        expérience premium inspirée du gaming, conçue pour les fans de
        football et les développeurs.
      </p>

      {/* Liste des joueurs */}
      <PlayersList />
    </div>
  );
}

export default App;
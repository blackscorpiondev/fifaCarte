import React from "react";
import PlayersList from "./PlayersList";

/**
 * Composant principal de l'application FIFA Cards
 * Affiche le titre de l'application et la liste des joueurs
 * @returns {JSX.Element} Le rendu du composant App
 */
function App() {
  return (
    <div className="App">
      {/* Titre principal de l'application */}
      <h1 style={{ textAlign: "center", margin: "20px" }}>
        FIFA Players Cards
      </h1>
      {/* Liste des joueurs de football */}
      <PlayersList />
    </div>
  );
}

export default App;

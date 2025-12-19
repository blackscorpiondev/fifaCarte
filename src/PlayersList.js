import React from "react";
import Player from "./component/Player";
import players from "./players";

/**
 * Composant qui affiche la liste des joueurs de football
 * Mappe sur le tableau de joueurs et affiche une carte pour chaque joueur
 * @returns {JSX.Element} Le rendu du composant PlayersList
 */
function PlayersList() {
  return (
    /* Conteneur flex pour aligner les cartes de joueurs */
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {/* Itération sur le tableau de joueurs pour créer une carte par joueur */}
      {players.map((player) => (
        /* Le nom du joueur est utilisé comme clé unique */
        /* Spread operator pour passer toutes les propriétés du joueur au composant Player */
        <Player key={player.name} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
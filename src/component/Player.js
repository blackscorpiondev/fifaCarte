import React from "react";
import Card from "react-bootstrap/Card";
import PropTypes from "prop-types";

/**
 * Composant qui affiche une carte avec les informations d'un joueur de football
 * @param {Object} props - Les propriétés du composant
 * @param {string} props.name - Le nom du joueur
 * @param {string} props.team - L'équipe du joueur
 * @param {string} props.nationality - La nationalité du joueur
 * @param {number} props.number - Le numéro du joueur
 * @param {number} props.age - L'âge du joueur
 * @param {string} props.image - L'URL de l'image du joueur
 * @returns {JSX.Element} Le rendu du composant Player
 */
function Player({ name, team, nationality, number, age, image }) {
  /**
   * Gère les erreurs de chargement d'image
   * @param {React.SyntheticEvent} e - L'événement d'erreur
   */
  const handleImageError = (e) => {
    // Remplace l'image par une image de remplacement en cas d'erreur
    e.target.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG0SfY9sYrn_LFIYRaUzOz8AqVN05Wgq533Q&s";
  };

  return (
    /* Carte Bootstrap pour afficher les informations du joueur */
    <Card style={{ width: "18rem", margin: "10px" }} className="player-card">
      {/* Image du joueur avec gestion d'erreur */}
      <Card.Img 
        variant="top" 
        src={image} 
        alt={`Photo de ${name}`}
        onError={handleImageError}
        style={{ height: "300px", objectFit: "cover" }}
      />
      {/* Corps de la carte contenant les informations du joueur */}
      <Card.Body>
        {/* Nom du joueur affiché comme titre */}
        <Card.Title as="h3">{name}</Card.Title>
        {/* Informations détaillées du joueur */}
        <Card.Text>
          {/* Équipe du joueur */}
          <div className="player-info">
            <span className="info-label">Équipe:</span> {team}
          </div>
          {/* Nationalité du joueur */}
          <div className="player-info">
            <span className="info-label">Nationalité:</span> {nationality}
          </div>
          {/* Numéro du joueur */}
          <div className="player-info">
            <span className="info-label">Numéro:</span> {number}
          </div>
          {/* Âge du joueur */}
          <div className="player-info">
            <span className="info-label">Âge:</span> {age}
          </div>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Définition des types de props pour une meilleure validation
Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  number: PropTypes.number,
  age: PropTypes.number,
  image: PropTypes.string
};

// Valeurs par défaut si une prop manque
Player.defaultProps = {
  name: "Joueur inconnu",
  team: "Équipe inconnue",
  nationality: "N/A",
  number: 0,
  age: "N/A",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG0SfY9sYrn_LFIYRaUzOz8AqVN05Wgq533Q&s"
};

export default Player;

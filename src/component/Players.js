import React from "react";
import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, number, age, image }) {
  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
      <Card.Img variant="top" src={image} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {number} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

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
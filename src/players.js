/**
 * Tableau des joueurs de football avec leurs informations
 * Chaque joueur contient: nom, équipe, nationalité, numéro, âge et image
 */
const players = [
  {
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentine",
    number: 10,
    age: 37,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lionel_Messi_NE_Revolution_Inter_Miami_7.9.25-178.jpg/250px-Lionel_Messi_NE_Revolution_Inter_Miami_7.9.25-178.jpg"
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    number: 7,
    age: 40,
    image: "https://i.pinimg.com/564x/41/e2/c6/41e2c622eb4a54b04b248429987182b8.jpg"
  },
  {
    name: "Kylian Mbappé",
    team: "PSG",
    nationality: "France",
    number: 7,
    age: 26,
    image: "https://www.footpack.fr/wp-content/uploads/2024/08/kylian-mbappe-real-madrid-2-819x1024.jpg"
  },
  {
    name: "Neymar Jr",
    team: "Al Hilal",
    nationality: "Brésil",
    number: 11,
    age: 33,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdXGV3c6LsmeAG-AtkFXjme0HRp-1Ig4ZYoQ&s"
  }
];

// Export du tableau de joueurs pour utilisation dans d'autres composants
export default players;
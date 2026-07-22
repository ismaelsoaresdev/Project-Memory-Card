import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CardGrid } from './components/CardGrid';
import './App.css';

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

export function App() {
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      const pokemonIds = [1, 4, 7, 25, 39, 52, 133, 143, 150, 151, 94, 132];

      try {
        const promises = pokemonIds.map(async (id) => {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
          const data = await response.json();
          
          return {
            id: data.id,
            name: data.name,
            image: data.sprites.other['official-artwork'].front_default,
          };
        });

        const pokemonData = await Promise.all(promises);
        setCards(shuffleArray(pokemonData));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Pokémons:", error);
      }
    };

    fetchPokemons();
  }, []);

  const handleCardClick = (id) => {
    if (clickedIds.includes(id)) {
      setScore(0);
      setClickedIds([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClickedIds([...clickedIds, id]);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }
    }

    setCards(shuffleArray(cards));
  };

  if (loading) {
    return <div className="loading">Loading Pokémons...</div>;
  }

  return (
    <div className="app-container">
      <Header score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardClick} />
      
      <footer className="footer">
        <p>Created for The Odin Project • Powered by PokéAPI</p>
      </footer>
    </div>
  );
}

export default App;
import { Scoreboard } from './Scoreboard';

export function Header({ score, bestScore }) {
  return (
    <header className="header">
      <h1>Pokémon Memory Game</h1>
      <p>Get points by clicking on an image, but don't click on any more than once!</p>
      <Scoreboard score={score} bestScore={bestScore} />
    </header>
  );
}   
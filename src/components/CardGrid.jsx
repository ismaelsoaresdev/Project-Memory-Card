import { Card } from './Card';

export function CardGrid({ cards, onCardClick }) {
  return (
    <main className="game-board">
      <section className="card-grid" aria-label="Memory cards">
        {cards.map((pokemon) => (
          <Card 
            key={pokemon.id} 
            pokemon={pokemon} 
            onClick={() => onCardClick(pokemon.id)} 
          />
        ))}
      </section>
    </main>
  );
}
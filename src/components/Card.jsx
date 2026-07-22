export function Card({ pokemon, onClick }) {
  return (
    <button className="card-button" onClick={onClick}>
      <figure>
        <img src={pokemon.image} alt={pokemon.name} />
        <figcaption>{pokemon.name}</figcaption>
      </figure>
    </button>
  );
}
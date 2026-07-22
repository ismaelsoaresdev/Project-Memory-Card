export function Scoreboard({ score, bestScore }) {
  return (
    <section className="scoreboard" aria-label="Scoreboard">
      <p>Score: <strong>{score}</strong></p>
      <p>Best Score: <strong>{bestScore}</strong></p>
    </section>
  );
}
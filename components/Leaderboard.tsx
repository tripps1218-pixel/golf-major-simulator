export default function Leaderboard({ players }: any) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold">Leaderboard</h2>

      <ul>
        {players
          .sort((a: any, b: any) => a.total - b.total)
          .map((p: any, i: number) => (
            <li key={i}>
              {i + 1}. {p.initials} — {p.total}
            </li>
          ))}
      </ul>
    </div>
  );
}
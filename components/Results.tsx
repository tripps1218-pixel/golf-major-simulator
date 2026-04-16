export default function Results({ scores }: any) {
  if (!scores) return null;

  const Scorecard = ({ title, data }: any) => (
    <div className="border rounded-xl p-4 mt-6">
      <h2 className="font-bold mb-2">{title}</h2>

      <div className="text-sm">
        Round total: {data.total}
      </div>

      <details className="mt-2">
        <summary>Hole-by-hole</summary>

        <div className="grid grid-cols-6 gap-1 mt-2 text-xs">
          {data.holes.map((h: number, i: number) => (
            <div key={i} className="p-1 border text-center">
              {Math.round(h)}
            </div>
          ))}
        </div>
      </details>
    </div>
  );

  return (
    <div className="mt-6">
      <h1 className="text-2xl font-bold">Scorecards</h1>

      <Scorecard title="Masters" data={scores.rounds[0]} />
      <Scorecard title="US Open" data={scores.rounds[1]} />
      <Scorecard title="The Open" data={scores.rounds[2]} />
      <Scorecard title="PGA Championship" data={scores.rounds[3]} />

      <div className="mt-6 font-bold text-lg">
        Total: {scores.total}
      </div>
    </div>
  );
}
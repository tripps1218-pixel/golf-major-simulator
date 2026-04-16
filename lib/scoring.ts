function simulateRound(base: number, variance: number) {
  return Math.round(base + (Math.random() * variance * 2 - variance));
}

export function calculateScores(stats: Stats) {
  const { handicap, accuracy, gir, scrambling, putts } = stats;

  const base = 72 + handicap;

  // difficulty modifiers
  const mastersBase = base + (1 - gir) * 10 + (putts - 30) * 1.5;
  const usOpenBase = base + (1 - accuracy) * 12 + (1 - scrambling) * 8;
  const openBase = base + (1 - accuracy) * 6;
  const pgaBase = base + ((1 - accuracy) + (1 - gir) + (1 - scrambling)) * 5;

  const buildScorecard = (tournamentBase: number, variance: number) => {
    const rounds = [
      simulateRound(tournamentBase, variance),
      simulateRound(tournamentBase, variance),
      simulateRound(tournamentBase, variance),
      simulateRound(tournamentBase, variance)
    ];

    return {
      rounds,
      total: rounds.reduce((a, b) => a + b, 0)
    };
  };

  const masters = buildScorecard(mastersBase, 2);
  const usOpen = buildScorecard(usOpenBase, 3);
  const open = buildScorecard(openBase, 4);
  const pga = buildScorecard(pgaBase, 2.5);

  return {
    masters,
    usOpen,
    open,
    pga,
    total: masters.total + usOpen.total + open.total + pga.total
  };
}
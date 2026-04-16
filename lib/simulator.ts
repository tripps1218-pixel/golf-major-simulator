type Stats = {
  handicap: number;
  accuracy: number;   // driving accuracy (0–1)
  gir: number;        // approach quality (0–1)
  scrambling: number; // short game (0–1)
  putts: number;      // avg putts baseline
};

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

// simulate one hole
function playHole(stats: Stats) {
  let strokes = 4; // baseline par 4 hole assumption

  // DRIVE
  if (Math.random() > stats.accuracy) {
    strokes += rand(0, 1); // missed fairway penalty
  }

  // APPROACH
  if (Math.random() > stats.gir) {
    strokes += rand(0.5, 1.5);
  }

  // SHORT GAME
  if (Math.random() > stats.scrambling) {
    strokes += rand(0.5, 1.2);
  }

  // PUTTING (always happens)
  strokes += stats.putts / 18 + rand(-0.2, 0.2);

  return strokes;
}

// simulate a round
function playRound(stats: Stats) {
  const holes = [];

  for (let i = 0; i < 18; i++) {
    holes.push(playHole(stats));
  }

  const total = holes.reduce((a, b) => a + b, 0);

  return {
    holes,
    total: Math.round(total)
  };
}

// simulate tournament
export function simulateTournament(stats: Stats) {
  const rounds = [];

  for (let i = 0; i < 4; i++) {
    rounds.push(playRound(stats));
  }

  const total = rounds.reduce((a, r) => a + r.total, 0);

  return {
    rounds,
    total: Math.round(total)
  };
}
"use client";

import { useState } from "react";
import InputForm from "@/components/InputForm";
import Results from "@/components/Results";
import Leaderboard from "@/components/Leaderboard";
import { simulateTournament } from "@/lib/simulator";

export default function Home() {
  const [scores, setScores] = useState<any>(null);
  const [players, setPlayers] = useState<any[]>([]);

  function handleSubmit(stats: Stats) {
  const result = simulateTournament(stats);

  setScores(result);

  setPlayers([
    ...players,
    {
      initials: stats.initials,
      total: result.total
    }
  ]);
}

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Golf Major Simulator
      </h1>

      <InputForm onSubmit={handleSubmit} />
      <Results scores={scores} />
      <Leaderboard players={players} />
    </main>
  );
}
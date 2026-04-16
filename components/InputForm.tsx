"use client";

import { useState } from "react";
import { Stats } from "@/lib/scoring";

export default function InputForm({ onSubmit }: { onSubmit: (stats: Stats) => void }) {
  const [form, setForm] = useState<Stats>({
    initials: "",
    handicap: 10,
    distance: 250,
    accuracy: 0.5,
    gir: 0.4,
    scrambling: 0.4,
    putts: 32
  });

  function handleChange(e: any) {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "initials" ? value : Number(value)
    });
  }

  return (
    <div className="space-y-4">
      <input name="initials" placeholder="Initials" onChange={handleChange} className="border p-2 w-full" />
      <input name="handicap" type="number" placeholder="Handicap" onChange={handleChange} className="border p-2 w-full" />

      <label>Driving Accuracy</label>
      <input name="accuracy" type="range" min="0" max="1" step="0.01" onChange={handleChange} />

      <label>GIR</label>
      <input name="gir" type="range" min="0" max="1" step="0.01" onChange={handleChange} />

      <label>Scrambling</label>
      <input name="scrambling" type="range" min="0" max="1" step="0.01" onChange={handleChange} />

      <input name="putts" type="number" placeholder="Putts per round" onChange={handleChange} className="border p-2 w-full" />

      <button
        onClick={() => onSubmit(form)}
        className="bg-green-600 text-white px-4 py-2"
      >
        Simulate
      </button>
    </div>
  );
}
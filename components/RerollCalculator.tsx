"use client";

import { useState } from "react";

type Race = "Human" | "Elf" | "Dwarf" | "Orc";

export default function RerollCalculator() {
  const [race, setRace] = useState<Race>("Human");
  const [targetRarity, setTargetRarity] = useState<string>("");
  const [currentRarity, setCurrentRarity] = useState<string>("");
  const [attempts, setAttempts] = useState<string>("1");
  const [result, setResult] = useState<{
    probability: number;
    expectedAttempts: number;
    estimatedRobux: number;
  } | null>(null);

  // Simplified rarity probabilities (actual game has more complex mechanics)
  const rarityProbabilities: Record<string, Record<Race, number>> = {
    Common: { Human: 0.5, Elf: 0.45, Dwarf: 0.55, Orc: 0.5 },
    Uncommon: { Human: 0.3, Elf: 0.35, Dwarf: 0.25, Orc: 0.3 },
    Rare: { Human: 0.15, Elf: 0.15, Dwarf: 0.15, Orc: 0.15 },
    Epic: { Human: 0.04, Elf: 0.04, Dwarf: 0.04, Orc: 0.04 },
    Legendary: { Human: 0.01, Elf: 0.01, Dwarf: 0.01, Orc: 0.01 },
  };

  // Pack costs in Robux (simplified)
  const packCosts: Record<Race, number> = {
    Human: 25,
    Elf: 30,
    Dwarf: 20,
    Orc: 35,
  };

  const calculate = () => {
    const target = targetRarity;
    const current = currentRarity;
    const att = parseInt(attempts);

    if (!target || !current || isNaN(att) || att <= 0) {
      setResult(null);
      return;
    }

    const baseProb = rarityProbabilities[target]?.[race] || 0;
    if (baseProb === 0) {
      setResult(null);
      return;
    }

    // Adjust probability based on current rarity (higher current = easier to get better)
    const currentProb = rarityProbabilities[current]?.[race] || 0;
    const adjustedProb = baseProb * (1 + currentProb * 0.1);

    const probability = 1 - Math.pow(1 - adjustedProb, att);
    const expectedAttempts = 1 / adjustedProb;
    const estimatedRobux = expectedAttempts * packCosts[race];

    setResult({
      probability: probability * 100,
      expectedAttempts,
      estimatedRobux,
    });
  };

  const rarities = Object.keys(rarityProbabilities);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Reroll Calculator</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Race
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(["Human", "Elf", "Dwarf", "Orc"] as Race[]).map((r) => (
              <button
                key={r}
                onClick={() => setRace(r)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  race === r
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Current Rarity
          </label>
          <select
            value={currentRarity}
            onChange={(e) => setCurrentRarity(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Select current rarity</option>
            {rarities.map((rarity) => (
              <option key={rarity} value={rarity}>
                {rarity}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target Rarity
          </label>
          <select
            value={targetRarity}
            onChange={(e) => setTargetRarity(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="">Select target rarity</option>
            {rarities.map((rarity) => (
              <option key={rarity} value={rarity}>
                {rarity}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Number of Attempts
          </label>
          <input
            type="number"
            value={attempts}
            onChange={(e) => setAttempts(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="1"
            min="1"
            step="1"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            How many pack openings you&apos;ll attempt
          </p>
        </div>

        <button
          onClick={calculate}
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
        >
          Calculate
        </button>

        {result && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Results</h3>
            <div className="space-y-2">
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                Probability of Success: {result.probability.toFixed(2)}%
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                Expected Attempts: {result.expectedAttempts.toFixed(2)}
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                Estimated Robux Cost: {Math.ceil(result.estimatedRobux)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

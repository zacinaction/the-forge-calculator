"use client";

import { useState } from "react";

export default function OreChanceCalculator() {
  const [rockLuck, setRockLuck] = useState<string>("0");
  const [pickaxeLuck, setPickaxeLuck] = useState<string>("0");
  const [baseOreChance, setBaseOreChance] = useState<string>("5");
  const [attempts, setAttempts] = useState<string>("1");
  const [result, setResult] = useState<{
    finalChance: number;
    probability: number;
    expectedOres: number;
  } | null>(null);

  const calculate = () => {
    const rock = parseFloat(rockLuck);
    const pickaxe = parseFloat(pickaxeLuck);
    const base = parseFloat(baseOreChance);
    const att = parseInt(attempts);

    if (
      isNaN(rock) ||
      isNaN(pickaxe) ||
      isNaN(base) ||
      isNaN(att) ||
      rock < 0 ||
      pickaxe < 0 ||
      base <= 0 ||
      base > 100 ||
      att <= 0
    ) {
      setResult(null);
      return;
    }

    // Calculate final chance with luck bonuses
    // Rock luck and pickaxe luck add to base chance
    const luckBonus = rock + pickaxe;
    const finalChance = Math.min(100, base + luckBonus);
    const finalChanceDecimal = finalChance / 100;

    // Probability of getting at least one ore
    const probability = 1 - Math.pow(1 - finalChanceDecimal, att);
    // Expected number of ores
    const expectedOres = finalChanceDecimal * att;

    setResult({
      finalChance,
      probability: probability * 100,
      expectedOres,
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Ore Chance Calculator</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Base Ore Chance (%)
          </label>
          <input
            type="number"
            value={baseOreChance}
            onChange={(e) => setBaseOreChance(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="5"
            min="0"
            max="100"
            step="0.1"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Base probability of finding ore from a rock (as percentage)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Rock Luck (%)
          </label>
          <input
            type="number"
            value={rockLuck}
            onChange={(e) => setRockLuck(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="0"
            min="0"
            step="0.1"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Additional luck bonus from rock properties
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Pickaxe Luck (%)
          </label>
          <input
            type="number"
            value={pickaxeLuck}
            onChange={(e) => setPickaxeLuck(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="0"
            min="0"
            step="0.1"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Additional luck bonus from pickaxe properties (e.g., Miner Shard rune)
          </p>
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
            How many times you&apos;ll attempt to mine ore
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
              <p className="text-lg text-gray-700 dark:text-gray-300">
                Final Chance: {result.finalChance.toFixed(2)}%
              </p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                Probability of Success: {result.probability.toFixed(2)}%
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                Expected Ores: {result.expectedOres.toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

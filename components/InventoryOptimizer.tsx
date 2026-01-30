"use client";

import { useState } from "react";
import { ores, type Ore } from "@/lib/gameData";
import { getOreImageWithFallback, getOrePlaceholder } from "@/lib/imageUtils";

type BuildType = "Tank" | "Damage";

export default function InventoryOptimizer() {
  const [inventory, setInventory] = useState<Map<string, number>>(new Map());
  const [buildType, setBuildType] = useState<BuildType>("Damage");
  const [result, setResult] = useState<{
    recommendedOres: Array<{ ore: string; count: number; multiplier: number }>;
    totalMultiplier: number;
    traits: string[];
  } | null>(null);

  const updateInventory = (oreName: string, count: number) => {
    const newInventory = new Map(inventory);
    if (count <= 0) {
      newInventory.delete(oreName);
    } else {
      newInventory.set(oreName, count);
    }
    setInventory(newInventory);
  };

  const optimize = () => {
    if (inventory.size === 0) {
      setResult(null);
      return;
    }

    // Convert inventory to array and sort by multiplier
    const inventoryArray = Array.from(inventory.entries())
      .map(([name, count]) => {
        const ore = ores.find((o) => o.name === name);
        return {
          name,
          count,
          multiplier: ore?.multiplier || 0,
          trait: ore?.trait,
        };
      })
      .filter((item) => item.multiplier > 0)
      .sort((a, b) => b.multiplier - a.multiplier);

    // For Tank builds, prioritize armor traits and high multipliers
    // For Damage builds, prioritize weapon traits and high multipliers
    const filteredOres = inventoryArray.filter((item) => {
      if (!item.trait) return true;
      if (buildType === "Tank") {
        return item.trait.appliesTo === "Armor" || item.trait.appliesTo === "Weapon/Armor";
      } else {
        return item.trait.appliesTo === "Weapon" || item.trait.appliesTo === "Weapon/Armor";
      }
    });

    // Select top ores (up to 4 different types)
    const recommendedOres = filteredOres.slice(0, 4).map((item) => ({
      ore: item.name,
      count: item.count,
      multiplier: item.multiplier,
    }));

    const totalMultiplier =
      recommendedOres.reduce((sum, ore) => sum + ore.multiplier * ore.count, 0) /
      recommendedOres.reduce((sum, ore) => sum + ore.count, 0);

    const traits = recommendedOres
      .map((rec) => {
        const ore = ores.find((o) => o.name === rec.ore);
        return ore?.trait?.name;
      })
      .filter((t): t is string => !!t);

    setResult({
      recommendedOres,
      totalMultiplier,
      traits,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Inventory Optimizer</h2>

      <div className="space-y-6">
        {/* Build Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Build Type
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setBuildType("Tank")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                buildType === "Tank"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              Tank
            </button>
            <button
              onClick={() => setBuildType("Damage")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                buildType === "Damage"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
            >
              Damage
            </button>
          </div>
        </div>

        {/* Inventory Input */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Ore Inventory
          </h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {ores.map((ore) => {
              const count = inventory.get(ore.name) || 0;
              return (
                <div
                  key={ore.name}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={getOreImageWithFallback(ore.name)}
                      alt={ore.name}
                      className="w-10 h-10 rounded object-cover flex-shrink-0"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getOrePlaceholder(ore.name);
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white">{ore.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {ore.multiplier.toFixed(2)}x
                        {ore.trait && ` · ${ore.trait.name}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateInventory(ore.name, count - 1)}
                      className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
                      disabled={count === 0}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={count}
                      onChange={(e) => updateInventory(ore.name, parseInt(e.target.value) || 0)}
                      className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-center"
                      min="0"
                    />
                    <button
                      onClick={() => updateInventory(ore.name, count + 1)}
                      className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={optimize}
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
        >
          Optimize Recipe
        </button>

        {result && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recommended Recipe ({buildType})
            </h3>
            <div className="space-y-2 mb-4">
              {result.recommendedOres.map((rec) => (
                <div
                  key={rec.ore}
                  className="flex items-center gap-3 p-2 bg-white dark:bg-gray-800 rounded"
                >
                  <img
                    src={getOreImageWithFallback(rec.ore)}
                    alt={rec.ore}
                    className="w-10 h-10 rounded object-cover flex-shrink-0"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = getOrePlaceholder(rec.ore);
                    }}
                  />
                  <span className="text-gray-900 dark:text-white">
                    {rec.ore} × {rec.count} ({rec.multiplier.toFixed(2)}x)
                  </span>
                </div>
              ))}
            </div>
            <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
              Total Multiplier: {result.totalMultiplier.toFixed(2)}x
            </div>
            {result.traits.length > 0 && (
              <div>
                <div className="font-semibold text-gray-900 dark:text-white mb-2">Active Traits:</div>
                <div className="flex flex-wrap gap-2">
                  {result.traits.map((trait, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

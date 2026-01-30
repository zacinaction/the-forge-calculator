"use client";

import { useState, useMemo } from "react";
import {
  ores,
  runes,
  calculateMultiplier,
  calculateComposition,
  getActiveTraits,
  calculateProbabilities,
  type Ore,
  type Rune,
} from "@/lib/gameData";
import { getOreImageWithFallback, getRuneImageWithFallback, getOrePlaceholder, getRunePlaceholder } from "@/lib/imageUtils";

type Mode = "Weapon" | "Armor";
type World = 1 | 2 | 3;

interface SelectedOre {
  name: string;
  count: number;
}

export default function ForgeCalculator() {
  const [mode, setMode] = useState<Mode>("Weapon");
  const [world, setWorld] = useState<World>(3);
  const [selectedOres, setSelectedOres] = useState<SelectedOre[]>([]);
  const [selectedRunes, setSelectedRunes] = useState<Rune[]>([]);
  const [oreSearch, setOreSearch] = useState("");

  const oreCounts = useMemo(() => {
    const map = new Map<string, number>();
    selectedOres.forEach((ore) => {
      map.set(ore.name, ore.count);
    });
    return map;
  }, [selectedOres]);

  const multiplier = useMemo(() => calculateMultiplier(oreCounts), [oreCounts]);
  const composition = useMemo(() => calculateComposition(oreCounts), [oreCounts]);
  const activeTraits = useMemo(() => getActiveTraits(composition), [composition]);
  const probabilities = useMemo(
    () => calculateProbabilities(oreCounts, mode, world),
    [oreCounts, mode, world]
  );

  const filteredOres = useMemo(() => {
    if (!oreSearch) return ores;
    const searchLower = oreSearch.toLowerCase();
    return ores.filter((ore) => ore.name.toLowerCase().includes(searchLower));
  }, [oreSearch]);

  const addOre = (ore: Ore) => {
    if (selectedOres.length >= 4 && !selectedOres.find((o) => o.name === ore.name)) {
      return; // Max 4 different ore types
    }

    const existing = selectedOres.find((o) => o.name === ore.name);
    if (existing) {
      setSelectedOres(
        selectedOres.map((o) => (o.name === ore.name ? { ...o, count: o.count + 1 } : o))
      );
    } else {
      setSelectedOres([...selectedOres, { name: ore.name, count: 1 }]);
    }
  };

  const removeOre = (oreName: string, removeAll = false) => {
    const existing = selectedOres.find((o) => o.name === oreName);
    if (!existing) return;

    if (removeAll || existing.count === 1) {
      setSelectedOres(selectedOres.filter((o) => o.name !== oreName));
    } else {
      setSelectedOres(
        selectedOres.map((o) => (o.name === oreName ? { ...o, count: o.count - 1 } : o))
      );
    }
  };

  const addRune = (rune: Rune) => {
    if (selectedRunes.length >= 3) return;
    // Rune must match mode or be applicable to both
    if (rune.appliesTo !== mode && rune.appliesTo !== "Weapon/Armor") return;
    if (selectedRunes.find((r) => r.name === rune.name)) return; // No duplicates

    setSelectedRunes([...selectedRunes, rune]);
  };

  const removeRune = (runeName: string) => {
    setSelectedRunes(selectedRunes.filter((r) => r.name !== runeName));
  };

  const totalOreCount = selectedOres.reduce((sum, ore) => sum + ore.count, 0);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Calculator */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mode Selection */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forge Calculator</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setMode("Weapon")}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    mode === "Weapon"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  Weapon
                </button>
                <button
                  onClick={() => setMode("Armor")}
                  className={`px-4 py-2 rounded-md font-medium transition-colors ${
                    mode === "Armor"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  Armor
                </button>
              </div>
            </div>

            {/* World Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                World
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setWorld(1)}
                  className={`px-3 py-1 rounded text-sm ${
                    world === 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  W1
                </button>
                <button
                  onClick={() => setWorld(2)}
                  className={`px-3 py-1 rounded text-sm ${
                    world === 2
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  W2
                </button>
                <button
                  onClick={() => setWorld(3)}
                  className={`px-3 py-1 rounded text-sm ${
                    world === 3
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  W3
                </button>
              </div>
            </div>

            {/* Forge Cauldron - Selected Ores */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Forge Cauldron
              </h3>
              <div className="flex flex-wrap gap-2 min-h-[60px] p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
                {selectedOres.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Add ores to see probabilities
                  </p>
                ) : (
                  selectedOres.map((ore) => {
                    const oreData = ores.find((o) => o.name === ore.name);
                    return (
                      <div
                        key={ore.name}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg border border-blue-300 dark:border-blue-700"
                      >
                        <img
                          src={getOreImageWithFallback(ore.name)}
                          alt={ore.name}
                          className="w-8 h-8 rounded object-cover"
                          onError={(e) => {
                            // Fallback to placeholder if image fails to load
                            const target = e.target as HTMLImageElement;
                            target.src = getOrePlaceholder(ore.name);
                          }}
                        />
                        <span className="font-medium text-gray-900 dark:text-white">
                          {ore.name} ({ore.count})
                        </span>
                        <button
                          onClick={() => removeOre(ore.name)}
                          className="text-red-600 hover:text-red-700 text-sm"
                          title="Remove 1"
                        >
                          −
                        </button>
                        <button
                          onClick={() => removeOre(ore.name, true)}
                          className="text-red-600 hover:text-red-700 text-sm font-bold"
                          title="Remove all"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
              <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Multiplier: {multiplier.toFixed(2)}x · {totalOreCount} ores selected
              </div>
            </div>

            {/* Composition & Traits */}
            {composition.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Composition & Traits
                </h3>
                <div className="space-y-2">
                  {composition.map((comp) => (
                    <div
                      key={comp.ore}
                      className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-900 rounded"
                    >
                      <img
                        src={getOreImageWithFallback(comp.ore)}
                        alt={comp.ore}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = getOrePlaceholder(comp.ore);
                        }}
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                        {comp.ore}: {comp.percentage.toFixed(1)}% ({comp.count})
                      </span>
                    </div>
                  ))}
                </div>
                {activeTraits.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Active Traits:</h4>
                    <div className="space-y-2">
                      {activeTraits.map((trait, idx) => (
                        <div key={idx} className="p-2 bg-green-50 dark:bg-green-900/20 rounded">
                          <div className="font-medium text-gray-900 dark:text-white">{trait.trait}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {trait.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Selected Runes */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Selected Runes ({selectedRunes.length}/3)
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedRunes.map((rune) => (
                  <div
                    key={rune.name}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg border border-purple-300 dark:border-purple-700"
                  >
                    <img
                      src={getRuneImageWithFallback(rune.name)}
                      alt={rune.name}
                      className="w-6 h-6 rounded object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getRunePlaceholder(rune.name);
                      }}
                    />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {rune.name}
                    </span>
                    <button
                      onClick={() => removeRune(rune.name)}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {selectedRunes.length < 3 && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Select ores to preview and slot runes
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Probability Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Forge Chances
            </h3>
            {probabilities.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">
                Add at least 3 ores to see probabilities.
              </p>
            ) : (
              <div className="space-y-2">
                {probabilities.map((prob, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded"
                  >
                    <span className="font-medium text-gray-900 dark:text-white">{prob.name}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">
                      {prob.probability.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Ore Selection */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Ores & Traits</h3>

            {/* Search */}
            <input
              type="text"
              value={oreSearch}
              onChange={(e) => setOreSearch(e.target.value)}
              placeholder="Search ores..."
              className="w-full px-4 py-2 mb-4 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />

            {/* Ore Grid */}
            <div className="max-h-[600px] overflow-y-auto space-y-2">
              {filteredOres.map((ore) => (
                <button
                  key={ore.name}
                  onClick={() => addOre(ore)}
                  disabled={selectedOres.length >= 4 && !selectedOres.find((o) => o.name === ore.name)}
                  className="w-full p-3 text-left bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={getOreImageWithFallback(ore.name)}
                      alt={ore.name}
                      className="w-12 h-12 rounded object-cover flex-shrink-0"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = getOrePlaceholder(ore.name);
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white">{ore.name}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {ore.multiplier.toFixed(2)}x
                      </div>
                      {ore.trait && (
                        <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          {ore.trait.name}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Rune Selection */}
            <div className="mt-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Select Runes</h4>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {runes
                  .filter((rune) => rune.appliesTo === mode || rune.appliesTo === "Weapon/Armor")
                  .map((rune) => (
                    <button
                      key={rune.name}
                      onClick={() => addRune(rune)}
                      disabled={
                        selectedRunes.length >= 3 ||
                        selectedRunes.some((r) => r.name === rune.name) ||
                        totalOreCount === 0
                      }
                      className="w-full p-2 text-left bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="flex items-center gap-2">
                      <img
                        src={getRuneImageWithFallback(rune.name)}
                        alt={rune.name}
                        className="w-8 h-8 rounded object-cover flex-shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = getRunePlaceholder(rune.name);
                        }}
                      />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 dark:text-white">{rune.name}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">{rune.description}</div>
                        </div>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

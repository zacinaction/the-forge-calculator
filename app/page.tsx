import Link from "next/link";
import ForgeCalculator from "@/components/ForgeCalculator";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            The Forge Calculator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Calculate forging probabilities, optimize ore combinations, and predict weapon and armor stats for The Forge Roblox game
          </p>
        </div>

        <div className="mb-16">
          <ForgeCalculator />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link
            href="/calculators/inventory-optimizer/"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Inventory Optimizer
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Store your ore inventory and get the best Tank or Damage recipes.
            </p>
          </Link>

          <Link
            href="/calculators/reroll/"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Reroll Calculator
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Estimate rerolls, pack odds, and Robux costs by race.
            </p>
          </Link>

          <Link
            href="/calculators/ore-chance/"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Ore Chance Calculator
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Check rock luck and pickaxe luck ore drop odds.
            </p>
          </Link>

          <Link
            href="/guide/"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Guides & Tutorials
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Learn how to use our calculators and optimize your gameplay.
            </p>
          </Link>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            About Our Calculators
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Your ultimate companion for Roblox&apos;s The Forge game. We provide accurate forging probability calculations, ore trait analysis, and stat predictions for World 1, World 2, and World 3 (The Peak) — covering all ores, weapons, and armor types.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Whether you&apos;re planning your next masterwork craft or exploring optimal ore combinations, our tools help you make smarter decisions and achieve better results in your forging adventures.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            All calculators are free to use and work entirely in your browser. No data is stored or transmitted to our servers.
          </p>
        </div>
      </div>
    </div>
  );
}

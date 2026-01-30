import OreChanceCalculator from "@/components/OreChanceCalculator";

export default function OreChancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Ore Chance Calculator
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Determine your chances of finding ore based on base chance, bonus modifiers, and number of attempts.
        </p>
      </div>
      <OreChanceCalculator />
    </div>
  );
}

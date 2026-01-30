import ForgeCalculator from "@/components/ForgeCalculator";

export default function ForgePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Forge Calculator
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calculate the total cost of forging items based on base cost, multiplier, and quantity.
        </p>
      </div>
      <ForgeCalculator />
    </div>
  );
}

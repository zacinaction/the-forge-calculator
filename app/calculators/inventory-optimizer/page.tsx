import InventoryOptimizer from "@/components/InventoryOptimizer";

export default function InventoryOptimizerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Inventory Optimizer
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Optimize your inventory selection to maximize value while staying within capacity limits.
        </p>
      </div>
      <InventoryOptimizer />
    </div>
  );
}

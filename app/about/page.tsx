export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        About Us
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Welcome to The Forge Calculator! We&apos;re dedicated to providing you with powerful, easy-to-use tools that help you make informed decisions in your gameplay.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Our mission is to create comprehensive calculator tools that are free, accessible, and easy to use. We believe that having the right information at your fingertips can enhance your gaming experience.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          What We Offer
        </h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
          <li>Forge Calculator - Calculate total forge costs with multipliers and quantities</li>
          <li>Inventory Optimizer - Maximize value within your inventory capacity</li>
          <li>Reroll Calculator - Analyze probability across multiple reroll attempts</li>
          <li>Ore Chance Calculator - Determine your chances of finding ore</li>
        </ul>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Privacy & Security
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          All our calculators run entirely in your browser. We don&apos;t collect, store, or transmit any of your data. Your privacy is important to us.
        </p>
      </div>
    </div>
  );
}

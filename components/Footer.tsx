import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4">The Forge Calculator</h3>
            <p className="text-sm">
              Your comprehensive tool for calculating forge costs, optimizing inventory, and analyzing probabilities.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/guide/" className="hover:text-white">
                  Guide
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-sm text-center">
            &copy; {new Date().getFullYear()} The Forge Calculator. All rights reserved.
          </p>
          <p className="text-xs text-center mt-2 text-gray-500">
            Disclaimer: This calculator is provided for informational purposes only. Results are estimates and may not reflect actual game mechanics.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { getGuides } from "@/lib/guides";

export default function GuidePage() {
  const guides = getGuides();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Guides & Tutorials
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Learn how to use our calculators and optimize your gameplay with our comprehensive guides.
        </p>
      </div>

      {guides.length === 0 ? (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            No guides available yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}/`}
              className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {guide.title}
              </h2>
              {guide.excerpt && (
                <p className="text-gray-600 dark:text-gray-400 mb-2">{guide.excerpt}</p>
              )}
              {guide.date && (
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  {new Date(guide.date).toLocaleDateString()}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

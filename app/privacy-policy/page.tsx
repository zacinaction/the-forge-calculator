export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Privacy Policy
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Introduction
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          At The Forge Calculator, we take your privacy seriously. This Privacy Policy explains how we handle information when you use our website and calculators.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Information We Don&apos;t Collect
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Our calculators run entirely in your browser. We do not collect, store, or transmit any personal information or calculation data. All calculations are performed locally on your device.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Cookies & Tracking
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          We do not use cookies or any tracking technologies. Your browsing activity on our site is not monitored or recorded.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Third-Party Services
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Our website is a static site that does not use third-party analytics or tracking services. All functionality is self-contained.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Changes to This Policy
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
        </p>
        
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          If you have questions about this Privacy Policy, please contact us through our contact page.
        </p>
      </div>
    </div>
  );
}

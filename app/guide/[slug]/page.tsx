import { notFound } from "next/navigation";
import Link from "next/link";
import { getGuideBySlug, getGuideContent, getGuides } from "@/lib/guides";

export async function generateStaticParams() {
  const guides = getGuides();
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const content = await getGuideContent(guide);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/guide/"
        className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block"
      >
        ← Back to Guides
      </Link>
      
      <article className="prose prose-lg dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {guide.title}
        </h1>
        
        {guide.date && (
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {new Date(guide.date).toLocaleDateString()}
          </p>
        )}
        
        <div
          className="prose prose-lg dark:prose-invert prose-headings:font-bold prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-a:text-blue-600 dark:prose-a:text-blue-400"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>
    </div>
  );
}

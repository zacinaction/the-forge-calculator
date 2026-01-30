import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const guidesDirectory = path.join(process.cwd(), "content/guides");

export interface Guide {
  slug: string;
  title: string;
  date?: string;
  excerpt?: string;
  content: string;
}

export function getGuides(): Guide[] {
  try {
    if (!fs.existsSync(guidesDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(guidesDirectory);
    const guides = fileNames
      .filter((name) => name.endsWith(".md"))
      .map((fileName) => {
        const slug = fileName.replace(/\.md$/, "");
        const fullPath = path.join(guidesDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data, content } = matter(fileContents);

        return {
          slug,
          title: data.title || slug,
          date: data.date,
          excerpt: data.excerpt,
          content,
        };
      });

    return guides.sort((a, b) => {
      if (a.date && b.date) {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return 0;
    });
  } catch (error) {
    console.error("Error reading guides:", error);
    return [];
  }
}

export function getGuideBySlug(slug: string): Guide | null {
  try {
    if (!fs.existsSync(guidesDirectory)) {
      return null;
    }

    const fullPath = path.join(guidesDirectory, `${slug}.md`);
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || slug,
      date: data.date,
      excerpt: data.excerpt,
      content,
    };
  } catch (error) {
    console.error("Error reading guide:", error);
    return null;
  }
}

export async function getGuideContent(guide: Guide): Promise<string> {
  const processedContent = await remark().use(html).process(guide.content);
  return processedContent.toString();
}

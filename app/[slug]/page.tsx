import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { getArticleData } from "@/lib/articles";

const Article = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const articleData = await getArticleData(slug);

  return (
    <section className="mx-auto w-full max-w-3/4 px-4 md:px-0 mb-20 flex flex-col gap-8 mt-20">
      <div
        className="
          rounded-2xl p-8 flex flex-col gap-6
          bg-[rgb(var(--card))]
          text-[rgb(var(--text))]
          border border-[rgb(var(--border))]
          shadow-xl
        "
      >
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-5 hover:text-amber-600 transition"
          >
            <ArrowLeftIcon width={22} />
            <span className="font-medium">Back to Home</span>
          </Link>
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            {articleData.date.toString()}
          </span>
        </div>

        <article
          className="article prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: articleData.contentHtml }}
        />
      </div>
    </section>
  );
};

export default Article;

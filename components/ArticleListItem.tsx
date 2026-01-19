import Link from "next/link";
import type { ArticleItem } from "@/types/types";

interface Props {
  category: string;
  articles: ArticleItem[];
}

const ArticleItemList = ({ category, articles }: Props) => {
  return (
    <div
      className="
        flex flex-col gap-4 rounded-2xl p-7 min-h-[220px]
        bg-[rgb(var(--card))]
        text-[rgb(var(--text))]
        border border-[rgb(var(--border))]
        shadow-xl
        hover:shadow-[0_8px_40px_rgba(var(--shadow),0.15)]
        transition-all duration-300
      "
    >
      <h2 className="font-cormorantGaramond text-3xl font-bold capitalize mb-2 hover:text-amber-600 transition-colors">
        {category}
      </h2>

      <div className="flex flex-col gap-2 text-base">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/${article.id}`}
            className="
              pl-2 border-l-2 border-transparent
              light:text-neutral-900 dark:text-neutral-200
              hover:text-amber-600
              hover:border-amber-600
              transition-colors
            "
          >
            {article.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ArticleItemList;

import { getCategorizedArticles } from "@/lib/articles";
import ArticleItemList from "@/components/ArticleListItem";
import ThemeToggle from "@/components/ThemeToggle";

const HomePage = () => {
  const articles = getCategorizedArticles();

  return (
    <section className="min-h-screen w-full flex flex-col items-center py-12 px-4 transition-colors duration-300">
      <div className="w-full max-w-7xl flex justify-end mb-6">
        <ThemeToggle />
      </div>

      <header className="flex flex-col items-center mb-12">
        <h1 className="font-cormorantGaramond text-6xl md:text-7xl font-light text-center tracking-tight mb-3">
          Minimal Blog
        </h1>
        <p className="text-lg dark:text-white text-center max-w-2xl">
          A modern, minimal blog for your thoughts, books, and business inspiration.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-7xl">
        {articles &&
          Object.keys(articles).map((category) => (
            <ArticleItemList
              key={category}
              category={category}
              articles={articles[category]}
            />
          ))}
      </section>
    </section>
  );
};

export default HomePage;

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, Check } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogsData';
import { SafeImage } from '../components/SafeImage';
import type { BlogCategory, PageRoute } from '../types';

interface BlogsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Kitchen Planning',
  'Brands & Buying',
  'Bedroom & Wardrobe Guides',
  'Media Walls & Joinery',
  'Care & Aftercare',
];

export const BlogsPage: React.FC<BlogsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const visibleArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === selectedCategory);

  const activeArticle = activeArticleId
    ? BLOG_ARTICLES.find((a) => a.id === activeArticleId) ?? null
    : null;

  if (activeArticle) {
    const currentIndex = BLOG_ARTICLES.findIndex((a) => a.id === activeArticle.id);
    const nextArticle = BLOG_ARTICLES[(currentIndex + 1) % BLOG_ARTICLES.length];

    return (
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <button
          type="button"
          onClick={() => {
            setActiveArticleId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#57534E] hover:text-[#1C1917] transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Planning Guides &amp; Blog</span>
        </button>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-semibold text-[#9A5B13]">{activeArticle.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{activeArticle.publishedDate}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums">{activeArticle.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-tight text-balance">
            {activeArticle.title}
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
            {activeArticle.summary}
          </p>
        </header>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5DFD7] bg-[#ECE5DC]">
          <SafeImage
            src={activeArticle.image}
            alt={activeArticle.imageAlt}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        {/* Practical Summary Takeaways */}
        <section className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917]">
            Key Takeaways Before You Start
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#1C1917]">
            {activeArticle.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#9A5B13] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Article Body */}
        <article className="space-y-8 border-b border-[#E5DFD7] pb-12">
          {activeArticle.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {section.heading}
              </h2>
              <div className="space-y-4 text-base text-[#57534E] leading-[1.7]">
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </article>

        {/* CTA & Next Guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#FAF8F5] border border-[#E5DFD7] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#9A5B13]">Birmingham &amp; Midlands</p>
              <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                Need on-site fitting advice for your room?
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Arrange a site survey to check wall levels, service feeds, and cabinet sizes before placing orders.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px] self-start"
            >
              <CalendarCheck className="w-4 h-4 text-[#D99B4E]" />
              <span>Book a Free Home Measure</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveArticleId(nextArticle.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-left bg-white border border-[#E5DFD7] hover:border-[#C8BFB3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4 transition-colors group"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#9A5B13]">
                Next Guide &middot; {nextArticle.category}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] group-hover:text-[#9A5B13] transition-colors">
                {nextArticle.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <span>Read Next Article</span>
              <ArrowRight className="w-4 h-4 text-[#9A5B13]" />
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Page Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9A5B13] tracking-wide">
          <BookOpen className="w-4 h-4" />
          <span>Blogs &amp; Planning Guides &middot; {visibleArticles.length} practical articles</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight text-balance">
          Installation Advice, Brand Comparisons &amp; Room Planning
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Honest, site-tested notes from our Birmingham fitting team on preparing your home for a new kitchen, choosing between supplier cabinet ranges, lighting Shaker fronts, and getting bedroom storage tolerances right.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter planning guides by topic"
        className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFEA] border border-[#E5DFD7] rounded-xl"
      >
        {BLOG_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === 'All'
              ? BLOG_ARTICLES.length
              : BLOG_ARTICLES.filter((a) => a.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                active
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {category}{' '}
              <span className="font-mono text-xs opacity-65 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Editorial Article Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleArticles.map((article) => (
          <article
            key={article.id}
            className="group bg-white border border-[#E5DFD7] rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
          >
            <div>
              <button
                type="button"
                onClick={() => {
                  setActiveArticleId(article.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label={`Read guide: ${article.title}`}
                className="block w-full aspect-[4/3] overflow-hidden bg-[#ECE5DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13]"
              >
                <SafeImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#9A5B13]">{article.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="tabular-nums">{article.readTime}</span>
                </div>

                <h2 className="font-display text-2xl font-semibold text-[#1C1917] leading-snug">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArticleId(article.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left hover:text-[#9A5B13] transition-colors"
                  >
                    {article.title}
                  </button>
                </h2>

                <p className="text-sm text-[#57534E] leading-relaxed">{article.summary}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-[#E5DFD7]">
              <button
                type="button"
                onClick={() => {
                  setActiveArticleId(article.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#9A5B13] transition-colors"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 text-[#9A5B13]" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Consultation Callout */}
      <div className="bg-[#F3EFEA] border border-[#E5DFD7] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            Ready to discuss your kitchen, bedroom, or media wall?
          </h2>
          <p className="text-sm sm:text-base text-[#57534E]">
            Speak directly with our Birmingham installation team or check our FAQs for survey and hardware guidance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="/faqs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faqs');
            }}
            className="inline-flex items-center justify-center px-5 py-3 bg-white hover:bg-[#FAF8F5] text-[#1C1917] border border-[#E5DFD7] text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
          >
            Read FAQs
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1917] hover:bg-[#332E2A] text-white text-sm font-semibold rounded-lg transition-colors min-h-[44px]"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

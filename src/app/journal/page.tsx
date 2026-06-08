import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data/blog";
import { formatShortDate } from "@/lib/utils/formatters";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Journal",
  description: "Faith, inspiration, lifestyle, and scripture — the Verse2Impress Journal.",
  openGraph: {
    title: `Journal | ${siteConfig.name}`,
    description: "Stories, scripture, and style from the Verse2Impress community.",
  },
};

const CATEGORIES = ["All", "Faith", "Scripture", "Inspiration", "Lifestyle"];

export default function JournalPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <div className="border-b border-white/5 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              The Journal
            </span>
          </div>
          <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight mb-6">
            Stories, Scripture & Style
          </h1>
          {/* Category filters */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`font-montserrat text-xs font-semibold tracking-widest uppercase px-4 py-2 border transition-colors ${
                  cat === "All"
                    ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                    : "border-white/10 text-brand-white/50 hover:border-brand-gold/30 hover:text-brand-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Featured Post */}
        {featured && (
          <div className="mb-16">
            <Link href={`/journal/${featured.handle}`} className="group block">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={featured.featuredImage}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 to-transparent" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-montserrat text-xs font-semibold tracking-widest text-brand-gold uppercase">
                      Featured
                    </span>
                    <span className="text-brand-white/20">·</span>
                    <span className="font-montserrat text-xs font-semibold tracking-widest text-brand-white/40 uppercase">
                      {featured.category}
                    </span>
                  </div>
                  <h2 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-4 group-hover:text-brand-gold transition-colors">
                    {featured.title}
                  </h2>
                  <p className="font-inter text-base text-brand-white/50 leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 font-inter text-xs text-brand-white/30">
                    <span>{featured.author}</span>
                    <span>·</span>
                    <span>{formatShortDate(featured.publishedAt)}</span>
                    <span>·</span>
                    <span>{featured.readTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post) => (
            <Link key={post.id} href={`/journal/${post.handle}`} className="group">
              <div className="relative aspect-[16/10] overflow-hidden mb-5">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 to-transparent" />
              </div>
              <div>
                <span className="font-montserrat text-xs font-semibold tracking-widest text-brand-gold/70 uppercase">
                  {post.category}
                </span>
                <h3 className="font-montserrat text-lg font-black text-brand-white uppercase tracking-tight mt-2 mb-3 group-hover:text-brand-gold transition-colors">
                  {post.title}
                </h3>
                <p className="font-inter text-sm text-brand-white/50 leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 font-inter text-xs text-brand-white/30">
                  <span>{formatShortDate(post.publishedAt)}</span>
                  <span>·</span>
                  <span>{post.readTime} min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

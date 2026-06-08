import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBlogPostByHandle, blogPosts } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils/formatters";
import { siteConfig } from "@/config/site";

interface JournalPostProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.handle }));
}

export async function generateMetadata({ params }: JournalPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostByHandle(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteConfig.name} Journal`,
      description: post.excerpt,
      images: [{ url: post.featuredImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default async function JournalPostPage({ params }: JournalPostProps) {
  const { slug } = await params;
  const post = getBlogPostByHandle(slug);

  if (!post) notFound();

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Back */}
      <div className="border-b border-white/5 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-montserrat text-xs text-brand-white/40 hover:text-brand-white uppercase tracking-widest transition-colors"
          >
            <ArrowLeft size={12} />
            Back to Journal
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative aspect-[21/9] max-h-[500px] overflow-hidden">
        <Image
          src={post.featuredImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
      </div>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-montserrat text-xs font-semibold tracking-widest text-brand-gold uppercase">
            {post.category}
          </span>
          <span className="text-brand-white/20">·</span>
          <span className="font-inter text-xs text-brand-white/40">
            {formatDate(post.publishedAt)}
          </span>
          <span className="text-brand-white/20">·</span>
          <span className="font-inter text-xs text-brand-white/40">
            {post.readTime} min read
          </span>
        </div>

        <h1 className="font-montserrat text-4xl sm:text-5xl font-black text-brand-white uppercase tracking-tight mb-6">
          {post.title}
        </h1>

        <p className="font-inter text-lg text-brand-white/60 leading-relaxed mb-10 border-l-2 border-brand-gold pl-6">
          {post.excerpt}
        </p>

        {/* Post Content */}
        <div className="prose prose-invert max-w-none">
          {post.content.split("\n\n").map((paragraph, i) => {
            const trimmed = paragraph.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith("**") && trimmed.endsWith("**") && !trimmed.slice(2, -2).includes("**")) {
              return (
                <h2
                  key={i}
                  className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mt-10 mb-4"
                >
                  {trimmed.slice(2, -2)}
                </h2>
              );
            }

            // Handle inline bold
            const rendered = trimmed.replace(
              /\*\*(.*?)\*\*/g,
              '<strong class="text-brand-white font-semibold">$1</strong>'
            ).replace(
              /\*(.*?)\*/g,
              '<em class="text-brand-white/80 italic">$1</em>'
            );

            return (
              <p
                key={i}
                className="font-inter text-base text-brand-white/60 leading-relaxed mb-5"
                dangerouslySetInnerHTML={{ __html: rendered }}
              />
            );
          })}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-white/5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="font-montserrat text-xs tracking-widest text-brand-white/30 uppercase border border-white/5 px-3 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
          <h2 className="font-montserrat text-2xl font-black text-brand-white uppercase tracking-tight mb-10">
            More from the Journal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {related.map((p) => (
              <Link key={p.id} href={`/journal/${p.handle}`} className="group">
                <div className="relative aspect-[16/10] overflow-hidden mb-4">
                  <Image
                    src={p.featuredImage}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="font-montserrat text-xs font-semibold tracking-widest text-brand-gold/70 uppercase">
                  {p.category}
                </span>
                <h3 className="font-montserrat text-lg font-black text-brand-white uppercase tracking-tight mt-2 group-hover:text-brand-gold transition-colors">
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

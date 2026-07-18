"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { CtaBlock } from "@/components/sections/CtaBlock";
import { Badge } from "@/components/ui/brand-badge";
import { ArrowLeft } from "lucide-react";

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h1 className="font-display text-4xl text-ink mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-forest hover:underline font-medium">
            ← Back to Journal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 lg:pt-40 bg-paper min-h-screen">
      <article className="content-wrap max-w-3xl mb-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-stone hover:text-forest transition-colors mb-12 text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>

        <div className="mb-12 text-center">
          <Badge variant="stone" className="mb-6">
            {post.category}
          </Badge>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-ink mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-3 text-sm text-stone">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span className="w-1 h-1 rounded-full bg-stone/40" />
            <span>{post.readTime}</span>
          </div>
        </div>

        <div className="w-full aspect-[21/9] rounded-[var(--radius-xl)] overflow-hidden mb-16">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        <div className="prose prose-lg lg:prose-xl prose-stone font-body mx-auto text-ink-soft">
          <p className="lead text-2xl text-ink font-medium mb-8">{post.excerpt}</p>
          <p>
            When entering the luxury tier of the Charleston real estate market, standard metrics and
            automated valuation models begin to break down. The intrinsic value of historic
            properties, waterfront access, and architectural pedigree simply cannot be captured by
            algorithms.
          </p>
          <p>
            Instead, buyers and sellers must look beyond the immediate comparables and understand the
            broader macro trends shaping the Lowcountry. Inventory in premium neighborhoods remains
            tightly constrained, not merely because of high demand, but because generational assets
            rarely trade on the open market.
          </p>
          <h2>The Off-Market Reality</h2>
          <p>
            A significant portion of eight-figure transactions south of Broad Street never appear on
            public listing services. These sales are orchestrated through private networks, requiring
            buyers to be connected with advisors who handle discreet placements.
          </p>
          <p>
            For sellers, this means evaluating whether maximum exposure or targeted positioning
            yields the better result. Often, a curated approach with qualified buyers produces a
            cleaner transaction with fewer contingencies.
          </p>
          <blockquote>
            &ldquo;True luxury representation isn&apos;t about being seen everywhere; it&apos;s
            about being seen by the right people at the right time.&rdquo;
          </blockquote>
          <p>
            As we look ahead, the premium placed on turnkey, fully-renovated historic properties
            will continue to expand. The friction and timeline associated with major renovations have
            pushed buyers toward paying a substantial premium for immediate livability.
          </p>
        </div>
      </article>

      <CtaBlock />
    </div>
  );
}

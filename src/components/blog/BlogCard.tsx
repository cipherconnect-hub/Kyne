"use client";
import Link from "next/link";
import { BlogPost } from "@/data/blog";
import { Badge } from "@/components/ui/brand-badge";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] mb-5">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <Badge variant="stone">{post.category}</Badge>
        <time className="text-stone text-xs" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
        <span className="text-stone/40 text-xs">{post.readTime}</span>
      </div>

      <h3 className="font-display text-xl text-ink mb-2 group-hover:text-forest transition-colors leading-snug">
        {post.title}
      </h3>
      <p className="text-ink-soft text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
    </Link>
  );
}

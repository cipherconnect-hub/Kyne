"use client";
import { BLOG_POSTS } from "@/data/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Newsletter } from "@/components/sections/Newsletter";

export default function BlogPage() {
  return (
    <div className="pt-32 lg:pt-40 bg-paper min-h-screen">
      <div className="content-wrap mb-24 border-b border-stone-light/30 pb-16">
        <SectionHeader
          eyebrow="The Journal"
          heading="Market insight & perspectives."
          description="Observations on the Charleston luxury real estate market, pricing strategies, and guides for navigating complex transactions."
          className="max-w-3xl"
        />
      </div>

      <div className="content-wrap pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>

      <div className="bg-paper-dim py-24 border-t border-stone-light/30">
        <div className="content-wrap flex flex-col items-center text-center">
          <SectionHeader
            heading="Get the private list."
            description="Join our newsletter for discreet market updates, off-market opportunities, and analytical deep dives delivered monthly."
            align="center"
            className="mb-10 max-w-xl"
          />
          <Newsletter />
        </div>
      </div>
    </div>
  );
}

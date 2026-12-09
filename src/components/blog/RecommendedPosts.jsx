// src/components/blog/RecommendedPosts.jsx
"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Calendar } from "lucide-react";

const fetchAllBlogs = async () => {
  const res = await fetch("/api/blogs/listing");
  if (!res.ok) throw new Error("Failed to fetch blogs");
  const posts = await res.json();
  return posts.map(post => {
    const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0];
    const featuredImageUrl = featuredMedia?.source_url || '';
    return {
      slug: post.slug,
      title: post.title?.rendered || '',
      imageUrl: post.meta?.ssim_image_url || featuredImageUrl || '/placeholder.svg',
      imageAlt: post.meta?.ssim_image_alt || featuredMedia?.alt_text || '',
      publishDate: post.date,
    };
  });
};

export function RecommendedPosts({ currentSlug, variant = "grid" }) {
  const { data: posts, isError } = useQuery({
    queryKey: ["posts-raw"],
    queryFn: fetchAllBlogs,
    staleTime: 5 * 60 * 1000,
  });

  if (isError) return null;

  const recommended = (posts || [])
    .filter((p) => p.slug !== currentSlug)
    .slice(0, variant === "sidebar" ? 8 : 4);

  if (!recommended.length) return null;

  if (variant === "sidebar") {
    return (
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-xl font-bold text-brandPurple">Recommended Blogs</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {recommended.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={() => window.scrollTo(0, 0)}
              className="group block px-5 py-4 transition-colors hover:bg-purple-50"
            >
              <p
                className="text-sm font-semibold leading-5 text-slate-700 transition-colors group-hover:text-brandPurple"
                dangerouslySetInnerHTML={{ __html: post.title }}
              />
            </Link>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold mb-6" style={{ color: "#003366" }}>
        Recommended Reading
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {recommended.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            onClick={() => window.scrollTo(0, 0)}
            className="group block rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-200"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={post.imageUrl || "/placeholder.svg"}
                alt={post.imageAlt || post.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <p
                className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-[#003366] transition-colors"
                dangerouslySetInnerHTML={{ __html: post.title }}
              />
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.publishDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

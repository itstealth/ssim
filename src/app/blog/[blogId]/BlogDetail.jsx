"use client";

import { useState, useMemo, useEffect } from "react";
import "@/app/blog-content.css";
import Link from "next/link";
import Image from "next/image";
import { ArticleSchema } from "@/components/Schema";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
  TableCaption,
} from "@/components/ui/table";
import { Clock, Calendar, ArrowLeft, List, ChevronDown, ChevronUp } from "lucide-react";
import { BlogCTA } from "@/components/blog/BlogCTA";
import { MidContentCTA } from "@/components/blog/MidContentCTA";
import { AuthorBio } from "@/components/blog/AuthorBio";
import { RecommendedPosts } from "@/components/blog/RecommendedPosts";
import { BlogFaq } from "@/components/blog/BlogFaq";
import { extractFaqSection } from "@/lib/blog-faq";
import { toHashName } from "@/lib/hash-name";

const mapBlogPost = (post) => {
  const meta = post.meta || {};
  const terms = post._embedded?.['wp:term'] || [];
  const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0];
  const featuredImageUrl = featuredMedia?.source_url || '';

  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered || '',
    content: post.content?.rendered || '',
    imageUrl: meta.ssim_image_url || featuredImageUrl || '',
    imageAlt: meta.ssim_image_alt || featuredMedia?.alt_text || '',
    authorName: meta.ssim_author_name || 'SSIM Hyderabad',
    publishDate: post.date,
    metaTitle: meta.ssim_meta_title || '',
    metaDescription: meta.ssim_meta_description || '',
    keywords: meta.ssim_keywords || '',
    canonicalUrl: meta.ssim_canonical_url || '',
    jsonLdSchema: meta.ssim_json_ld || '',
    ogTitle: meta.ssim_og_title || '',
    ogDescription: meta.ssim_og_description || '',
    ogImageUrl: meta.ssim_og_image_url || '',
    categories: (terms[0] || []).map(t => t.name),
    tags: (terms[1] || []).map(t => t.name),
  };
};

// Safe JSON parse that NEVER throws
const parseJsonField = (value, defaultValue = []) => {
  if (typeof value !== "string") return defaultValue;
  const s = value.trim();
  if (!s) return defaultValue;
  try {
    return JSON.parse(s);
  } catch {
    return defaultValue;
  }
};

export default function BlogDetail({ initialPost }) {

  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);

  const blog = useMemo(() => mapBlogPost(initialPost), [initialPost]);
  const isLoading = false;
  const error = null;

  // Convert HTML table to shadcn Table component
  const convertTableToComponent = (tableElement) => {
    const thead = tableElement.querySelector("thead");
    const tbody = tableElement.querySelector("tbody");
    const tfoot = tableElement.querySelector("tfoot");
    const caption = tableElement.querySelector("caption");

    const allRows = tableElement.querySelectorAll("tr");
    let headerRows = [];
    let bodyRows = [];

    const isHeaderRow = (row) => {
      const cells = row.querySelectorAll("th, td");
      if (cells.length === 0) return false;

      const hasThElements = Array.from(cells).some(
        (cell) => cell.tagName === "TH"
      );
      if (hasThElements) return true;

      const allCellsHaveStrong = Array.from(cells).every((cell) =>
        cell.querySelector("strong")
      );
      if (allCellsHaveStrong) return true;

      const allCellsCentered = Array.from(cells).every((cell) => {
        const style = cell.getAttribute("style") || "";
        const p = cell.querySelector("p");
        const pStyle = p ? p.getAttribute("style") || "" : "";
        return (
          style.includes("text-align:center") ||
          pStyle.includes("text-align:center")
        );
      });
      if (allCellsCentered && cells.length > 0) return true;

      return false;
    };

    if (!thead) {
      if (tbody) {
        const tbodyRows = tbody.querySelectorAll("tr");
        if (tbodyRows.length > 0) {
          const firstRow = tbodyRows[0];
          if (isHeaderRow(firstRow)) {
            headerRows = [firstRow];
            bodyRows = Array.from(tbodyRows).slice(1);
          } else {
            bodyRows = Array.from(tbodyRows);
          }
        }
      } else {
        if (allRows.length > 0) {
          const firstRow = allRows[0];
          if (isHeaderRow(firstRow)) {
            headerRows = [firstRow];
            bodyRows = Array.from(allRows).slice(1);
          } else {
            bodyRows = Array.from(allRows);
          }
        }
      }
    } else {
      if (tbody) bodyRows = Array.from(tbody.querySelectorAll("tr"));
    }

    return (
      <div className="my-8 w-full table-scroll-container">
        <Table className="w-full min-w-full border-collapse border border-slate-200 rounded-lg blog-table">
          {caption && (
            <TableCaption className="mb-4 text-left">
              <div dangerouslySetInnerHTML={{ __html: caption.innerHTML }} />
            </TableCaption>
          )}

          {(thead || headerRows.length > 0) && (
            <TableHeader
              className="blog-table-header"
              style={{ backgroundColor: "#400F60", background: "#400F60" }}
            >
              {thead
                ? Array.from(thead.querySelectorAll("tr")).map(
                    (tr, rowIndex) => (
                      <TableRow
                        key={rowIndex}
                        className="blog-table-header-row"
                        style={{
                          backgroundColor: "#400F60",
                          background: "#400F60",
                        }}
                      >
                        {Array.from(tr.querySelectorAll("th, td")).map(
                          (cell, cellIndex) => (
                            <TableHead
                              key={cellIndex}
                              className="px-6 py-4 text-left font-bold text-white border-b-2 border-slate-300 whitespace-nowrap blog-table-header-cell"
                              style={{
                                backgroundColor: "#400F60",
                                background: "#400F60",
                                color: "#ffffff",
                              }}
                              dangerouslySetInnerHTML={{
                                __html: cell.innerHTML,
                              }}
                            />
                          )
                        )}
                      </TableRow>
                    )
                  )
                : headerRows.map((tr, rowIndex) => (
                    <TableRow
                      key={rowIndex}
                      className="blog-table-header-row"
                      style={{
                        backgroundColor: "#400F60",
                        background: "#400F60",
                      }}
                    >
                      {Array.from(tr.querySelectorAll("th, td")).map(
                        (cell, cellIndex) => (
                          <TableHead
                            key={cellIndex}
                            className="px-6 py-4 text-left font-bold text-white border-b-2 border-slate-300 whitespace-nowrap blog-table-header-cell"
                            style={{
                              backgroundColor: "#400F60",
                              background: "#400F60",
                              color: "#ffffff",
                            }}
                            dangerouslySetInnerHTML={{ __html: cell.innerHTML }}
                          />
                        )
                      )}
                    </TableRow>
                  ))}
            </TableHeader>
          )}

          {(tbody || bodyRows.length > 0) && (
            <TableBody>
              {tbody && !headerRows.length
                ? Array.from(tbody.querySelectorAll("tr")).map(
                    (tr, rowIndex) => (
                      <TableRow
                        key={rowIndex}
                        className="border-b border-slate-200 hover:bg-slate-50"
                      >
                        {Array.from(tr.querySelectorAll("td, th")).map(
                          (cell, cellIndex) => {
                            const isHeader = cell.tagName === "TH";
                            const CellComponent = isHeader
                              ? TableHead
                              : TableCell;
                            return (
                              <CellComponent
                                key={cellIndex}
                                className={`px-6 py-4 text-slate-700 whitespace-nowrap ${
                                  isHeader
                                    ? "font-bold text-white bg-brandPurple"
                                    : ""
                                }`}
                                dangerouslySetInnerHTML={{
                                  __html: cell.innerHTML,
                                }}
                              />
                            );
                          }
                        )}
                      </TableRow>
                    )
                  )
                : bodyRows.map((tr, rowIndex) => (
                    <TableRow
                      key={rowIndex}
                      className="border-b border-slate-200 hover:bg-slate-50"
                    >
                      {Array.from(tr.querySelectorAll("td, th")).map(
                        (cell, cellIndex) => {
                          const isHeader = cell.tagName === "TH";
                          const CellComponent = isHeader
                            ? TableHead
                            : TableCell;
                          return (
                            <CellComponent
                              key={cellIndex}
                              className={`px-6 py-4 text-slate-700 whitespace-nowrap ${
                                isHeader
                                  ? "font-bold text-white bg-brandPurple"
                                  : ""
                              }`}
                              dangerouslySetInnerHTML={{
                                __html: cell.innerHTML,
                              }}
                            />
                          );
                        }
                      )}
                    </TableRow>
                  ))}
            </TableBody>
          )}

          {tfoot && (
            <TableFooter>
              {Array.from(tfoot.querySelectorAll("tr")).map((tr, rowIndex) => (
                <TableRow key={rowIndex}>
                  {Array.from(tr.querySelectorAll("td, th")).map(
                    (cell, cellIndex) => (
                      <TableCell
                        key={cellIndex}
                        className="px-6 py-4 font-medium whitespace-nowrap"
                        dangerouslySetInnerHTML={{ __html: cell.innerHTML }}
                      />
                    )
                  )}
                </TableRow>
              ))}
            </TableFooter>
          )}
        </Table>
      </div>
    );
  };

  const { tocHtml, contentWithoutToc } = useMemo(() => {
    if (!blog?.content) return { tocHtml: null, contentWithoutToc: "" };
    const html = blog.content;
    const startStr = '<div id="ez-toc-container"';
    const startIdx = html.indexOf(startStr);
    if (startIdx === -1) return { tocHtml: null, contentWithoutToc: html };

    let divCount = 0;
    let endIdx = -1;
    const tagRegex = /<\/?div[^>]*>/gi;
    tagRegex.lastIndex = startIdx;
    
    let match;
    while ((match = tagRegex.exec(html)) !== null) {
      if (match[0].toLowerCase().startsWith('</div')) {
        divCount--;
        if (divCount === 0) {
          endIdx = match.index + match[0].length;
          break;
        }
      } else if (match[0].toLowerCase().startsWith('<div')) {
        divCount++;
      }
    }

    if (endIdx !== -1) {
      let extractedToc = html.substring(startIdx, endIdx);
      
      // Fix TOC links: The WP plugin generates absolute URLs like 
      // href="https://ssim.ac.in/slug/#hash", which breaks Next.js routing.
      // We convert them to purely relative anchor links href="#hash"
      extractedToc = extractedToc.replace(/href="[^"]*#/g, 'href="#');

      return {
        tocHtml: extractedToc,
        contentWithoutToc: html.substring(0, startIdx) + html.substring(endIdx)
      };
    }
    return { tocHtml: null, contentWithoutToc: html };
  }, [blog?.content]);

  useEffect(() => {
    if (!tocHtml) return;

    const tocRoots = Array.from(
      document.querySelectorAll(".sidebar-toc-only")
    );
    const contentRoot = document.querySelector(".main-content-no-toc");
    if (!contentRoot || tocRoots.length === 0) return;

    const anchors = tocRoots.flatMap((root) =>
      Array.from(root.querySelectorAll('a[href^="#"]'))
    );
    const contentTargets = Array.from(contentRoot.querySelectorAll("[id]"));
    const targetByLegacyHash = new Map();

    anchors.forEach((anchor) => {
      const rawHash = anchor.getAttribute("href")?.slice(1);
      if (!rawHash || targetByLegacyHash.has(rawHash)) return;

      let decodedHash = rawHash;
      try {
        decodedHash = decodeURIComponent(rawHash);
      } catch {
        // Keep the literal fragment if the CMS emitted malformed escaping.
      }

      const target = contentTargets.find((element) => element.id === decodedHash);
      if (target) targetByLegacyHash.set(rawHash, { decodedHash, target, anchor });
    });

    const canonicalByLegacyHash = new Map();
    const usedHashes = new Set();
    targetByLegacyHash.forEach(({ decodedHash, target, anchor }, legacyHash) => {
      const baseHash = toHashName(anchor.textContent) || toHashName(decodedHash);
      let canonicalHash = baseHash;
      let suffix = 2;

      while (
        usedHashes.has(canonicalHash) ||
        contentTargets.some(
          (element) => element.id === canonicalHash && element !== target
        )
      ) {
        canonicalHash = `${baseHash}-${suffix++}`;
      }

      usedHashes.add(canonicalHash);
      canonicalByLegacyHash.set(legacyHash, canonicalHash);

      if (target.id !== canonicalHash) {
        const legacyAlias = document.createElement("span");
        legacyAlias.id = target.id;
        legacyAlias.setAttribute("aria-hidden", "true");
        legacyAlias.style.display = "block";
        legacyAlias.style.height = "0";
        legacyAlias.style.scrollMarginTop = "7rem";
        target.before(legacyAlias);
        target.id = canonicalHash;
      }
    });

    anchors.forEach((anchor) => {
      const rawHash = anchor.getAttribute("href")?.slice(1);
      const canonicalHash = canonicalByLegacyHash.get(rawHash);
      if (canonicalHash) anchor.setAttribute("href", `#${canonicalHash}`);
    });

    const currentHash = window.location.hash.slice(1);
    const canonicalHash = canonicalByLegacyHash.get(currentHash) || currentHash;
    if (currentHash && canonicalHash !== currentHash) {
      const url = new URL(window.location.href);
      url.hash = canonicalHash;
      window.history.replaceState(window.history.state, "", url);
    }
    if (canonicalHash) {
      window.requestAnimationFrame(() => {
        document.getElementById(canonicalHash)?.scrollIntoView();
      });
    }
  }, [contentWithoutToc, tocHtml]);

  const processedContent = useMemo(() => {
    if (!contentWithoutToc) return [];

    // Pull the FAQ block out so it renders as a designed accordion.
    const faqSection = extractFaqSection(contentWithoutToc);
    const content = faqSection ? faqSection.before : contentWithoutToc;
    const withFaq = (parts) => {
      if (!faqSection) return parts;
      return [
        ...parts,
        { type: "faq", faq: faqSection.faq, key: "faq" },
        ...(faqSection.after.trim() ? expandTables(faqSection.after, "post-faq") : []),
      ];
    };

    // Find the position right after the 3rd </p> in the entire content
    const pCloseRegex = /<\/p>/gi;
    let paraCount = 0;
    let insertPos = -1;
    let match;

    while ((match = pCloseRegex.exec(content)) !== null) {
      paraCount++;
      if (paraCount === 3) {
        insertPos = match.index + match[0].length;
        break;
      }
    }

    // Helper to expand an HTML segment into table + html parts (no CTA injection)
    function expandTables(html, keyPrefix) {
      if (!html.includes("<table") && !html.includes("<TABLE")) {
        return [{ type: "html", content: html, key: `${keyPrefix}-0` }];
      }
      const tableRegex = /<table[^>]*>[\s\S]*?<\/table>/gi;
      const result = [];
      let lastIdx = 0;
      let tIdx = 0;
      let m;
      while ((m = tableRegex.exec(html)) !== null) {
        if (m.index > lastIdx) {
          const chunk = html.substring(lastIdx, m.index);
          if (chunk.trim()) result.push({ type: "html", content: chunk, key: `${keyPrefix}-h${tIdx}` });
        }
        result.push({ type: "table", content: m[0], key: `${keyPrefix}-t${tIdx}` });
        lastIdx = m.index + m[0].length;
        tIdx++;
      }
      if (lastIdx < html.length) {
        const rest = html.substring(lastIdx);
        if (rest.trim()) result.push({ type: "html", content: rest, key: `${keyPrefix}-h${tIdx}` });
      }
      return result.length > 0 ? result : [{ type: "html", content: html, key: `${keyPrefix}-0` }];
    }

    // If there aren't 3 paragraphs, just render the whole content without CTA
    if (insertPos === -1) {
      return withFaq(expandTables(content, "main-chunk"));
    }

    const before = content.substring(0, insertPos);
    const after = content.substring(insertPos);

    const parts = [];
    if (before.trim()) parts.push(...expandTables(before, "before"));
    parts.push({ type: "cta", key: "mid-cta" });
    if (after.trim()) parts.push(...expandTables(after, "after"));

    return withFaq(parts);
  }, [contentWithoutToc]);

  // Build schema data before any conditional returns to keep hook order stable
  const blogSchema = useMemo(() => {
    if (!blog) return null;
    return {
      headline: blog.title,
      image:
        blog.featuredImage ||
        blog.image ||
        blog.imageUrl ||
        "https://ssim.ac.in/logo-transparent-35-years.png",
      author: {
        "@type": "Organization",
        name: blog.authorName || "Siva Sivani Institute of Management",
      },
      publisher: {
        "@type": "Organization",
        name: "Siva Sivani Institute of Management",
        logo: {
          "@type": "ImageObject",
          url: "https://ssim.ac.in/logo-transparent-35-years.png",
        },
      },
      datePublished: blog.publishDate,
    };
  }, [blog]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50/50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-slate-200 rounded w-1/4" />
            <div className="h-12 bg-slate-200 rounded w-3/4" />
            <div className="h-64 bg-slate-200 rounded" />
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-5/6" />
              <div className="h-4 bg-slate-200 rounded w-4/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50/50 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 font-semibold mb-2">
            Error loading blog post
          </p>
          <p className="text-slate-600">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-slate-50/50 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-700 font-semibold">No blog data found.</p>
        </div>
      </div>
    );
  }

  // IMPORTANT FIX:
  // Your API returns categories as an ARRAY already (as shown in your response).
  // If it ever comes as a JSON string, this still handles it safely.
  const categories = Array.isArray(blog.categories)
    ? blog.categories
    : parseJsonField(blog.categories, []);

  const tags = Array.isArray(blog.tags)
    ? blog.tags
    : parseJsonField(blog.tags, []);

  const readTime = `${Math.ceil(
    ((blog.content || "").split(" ").length || 0) / 200
  )} min read`;

  const publishDate = new Date(blog.publishDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const authorInitials = (blog.authorName || "A")
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <>
      {blogSchema && <ArticleSchema {...blogSchema} />}

      <div className="min-h-screen bg-slate-50/50 py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <Button
            variant="ghost"
            className="mb-8 text-purple-600 hover:text-purple-700 hover:bg-purple-50 -ml-2"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
          </Button>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
            <article className="min-w-0 space-y-8">
              <header className="space-y-6">
                <h1
                  className="text-3xl sm:text-5xl font-bold text-brandPurple leading-tight"
                  dangerouslySetInnerHTML={{ __html: blog.title }}
                />

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12 border-2 border-purple-100">
                      <AvatarImage src="/placeholder.svg" alt={blog.authorName} />
                      <AvatarFallback>{authorInitials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {blog.authorName}
                      </p>
                      <p className="text-sm text-slate-600">Author</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {publishDate}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {readTime}
                    </div>
                  </div>
                </div>
              </header>

              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden">
                <img
                  src={blog.imageUrl}
                  alt={blog.imageAlt || blog.title}
                  className="object-cover w-full h-full"
                />
              </div>

              {tocHtml && (
                <div className="w-full rounded-2xl bg-white p-4 sm:p-5 shadow-md border border-slate-200/80 text-sm blog-content sidebar-toc-only mobile-toc-hide-title">
                  <button
                    type="button"
                    onClick={() => setIsMobileTocOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between font-bold text-brandPurple text-base focus:outline-none cursor-pointer"
                    aria-expanded={isMobileTocOpen}
                  >
                    <span className="flex items-center gap-2">
                      <List className="w-5 h-5 text-purple-600" />
                      <span>Table of Contents</span>
                    </span>
                    {isMobileTocOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-500 transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-200" />
                    )}
                  </button>

                  {isMobileTocOpen && (
                    <div className="mt-3 pt-3 border-t border-slate-100 animate-in fade-in duration-200">
                      <div dangerouslySetInnerHTML={{ __html: tocHtml }} />
                    </div>
                  )}
                </div>
              )}

              <Card className="border-none shadow-lg">
                <CardContent className="p-6 sm:p-8 lg:p-10 xl:p-12">
                  <div className="blog-content main-content-no-toc">
                    {processedContent.map((part) => {
                      if (part.type === "cta") return <MidContentCTA key={part.key} />;
                      if (part.type === "faq") return <BlogFaq key={part.key} faq={part.faq} />;
                      if (part.type === "table") {
                        if (typeof window === "undefined")
                          return <div key={part.key} dangerouslySetInnerHTML={{ __html: part.content }} />;
                        try {
                          const parser = new DOMParser();
                          const doc = parser.parseFromString(part.content, "text/html");
                          const tableEl = doc.querySelector("table");
                          if (!tableEl)
                            return (
                              <div
                                key={part.key}
                                dangerouslySetInnerHTML={{ __html: part.content }}
                              />
                            );
                          return <div key={part.key}>{convertTableToComponent(tableEl)}</div>;
                        } catch {
                          return (
                            <div
                              key={part.key}
                              dangerouslySetInnerHTML={{ __html: part.content }}
                            />
                          );
                        }
                      }
                      return (
                        <div
                          key={part.key}
                          dangerouslySetInnerHTML={{ __html: part.content }}
                        />
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {((categories && categories.length > 0) || (tags && tags.length > 0)) && (
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
                  {categories && categories.length > 0 && (
                    <div className="flex gap-2 flex-wrap items-center">
                      <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider mr-2">Categories:</span>
                      {categories.map((category) => (
                        <Link key={`cat-${category}`} href={`/blog?category=${encodeURIComponent(category)}`}>
                          <Badge
                            variant="secondary"
                            className="bg-purple-100 text-purple-700 hover:bg-purple-200 cursor-pointer"
                          >
                            {category}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  )}

                  {tags && tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap items-center">
                      <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider mr-2">Tags:</span>
                      {tags.map((tag) => (
                        <Link key={`tag-${tag}`} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                          <Badge
                            variant="outline"
                            className="text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer border-slate-300"
                          >
                            # {tag}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <AuthorBio />
              <BlogCTA />
              <div className="space-y-8 lg:hidden">
                <a
                  href="https://apply.ssim.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Apply for SSIM PGDM programmes"
                  className="mx-auto block w-full max-w-sm overflow-hidden rounded-2xl shadow-lg"
                >
                  <Image
                    src="/blog/ssim-global-management-admissions-2027.jpeg"
                    alt="SSIM PGDM admissions 2027–2029"
                    width={832}
                    height={1248}
                    sizes="(max-width: 640px) calc(100vw - 2rem), 384px"
                    className="h-auto w-full"
                  />
                </a>
                <RecommendedPosts currentSlug={blog.slug} />
              </div>
            </article>

            <aside className="hidden self-start space-y-6 lg:sticky lg:top-24 lg:block">
              <a
                href="https://apply.ssim.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Apply for SSIM PGDM programmes"
                className="block overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-4"
              >
                <Image
                  src="/blog/ssim-global-management-admissions-2027.jpeg"
                  alt="SSIM PGDM admissions 2027–2029"
                  width={832}
                  height={1248}
                  sizes="(min-width: 1280px) 320px, 280px"
                  className="h-auto w-full"
                />
              </a>

              <RecommendedPosts currentSlug={blog.slug} variant="sidebar" />

              <div>
                <a
                  href="https://apply.ssim.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Apply for SSIM PGDM programmes"
                  className="block overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-4"
                >
                  <Image
                    src="/blog/ssim-global-management-admissions-2027.jpeg"
                    alt="SSIM PGDM admissions 2027–2029"
                    width={832}
                    height={1248}
                    sizes="(min-width: 1280px) 320px, 280px"
                    className="h-auto w-full"
                  />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

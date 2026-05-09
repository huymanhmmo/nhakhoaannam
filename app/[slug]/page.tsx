import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Calendar,
  Clock,
  ArrowLeft,
  Phone,
  User,
  Tag,
  Share2,
  ArrowRight,
} from "lucide-react";
import { blogPosts, getBlogPostBySlug, getRelatedPosts } from "@/lib/data/blog-posts";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";
import { extractHeadings, injectHeadingIds } from "@/lib/blog-utils";
import CTASection from "@/components/home/CTASection";
import ReadingProgress from "@/components/shared/ReadingProgress";
import TableOfContents from "@/components/shared/TableOfContents";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Nha Khoa Tâm An Nam Định`,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: post.image || "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, post.category);
  const headings = extractHeadings(post.content);
  const processedContent = injectHeadingIds(post.content);

  const articleSchema = getArticleSchema({
    title: post.title,
    description: post.excerpt,
    url: absoluteUrl(`/${slug}`),
    datePublished: post.date,
    image: absoluteUrl(post.image || "/og-image.jpg"),
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Kiến Thức Nha Khoa", url: absoluteUrl("/kien-thuc-nha-khoa") },
    { name: post.title, url: absoluteUrl(`/${slug}`) },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Nha Khoa Tâm An",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Nha Khoa Tâm An Nam Định",
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/${slug}`),
    },
    keywords: post.tags.join(", "),
    image: absoluteUrl(post.image || "/og-image.jpg"),
  };

  const formattedDate = new Date(post.date).toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Reading progress bar */}
      <ReadingProgress />

      {/* ── HERO — 2 cột: text trái / ảnh phải ──────── */}
      <section className="pt-24 pb-0 bg-gradient-hero">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-slate-500 pt-5 pb-6 flex-wrap">
            <Link href="/" className="hover:text-sky-600 transition-colors">Trang Chủ</Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-300" />
            <Link href="/kien-thuc-nha-khoa" className="hover:text-sky-600 transition-colors">Kiến Thức Nha Khoa</Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-300" />
            <span className="text-slate-700 font-medium line-clamp-1 max-w-[200px] sm:max-w-xs">{post.title}</span>
          </nav>

          {/* 2-column hero */}
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-center pb-10">
            {/* LEFT — text */}
            <div>
              {/* Category pill */}
              <span className="inline-flex items-center gap-1.5 bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                {post.category}
              </span>

              <h1
                className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {post.title}
              </h1>

              <p className="text-base text-slate-600 leading-relaxed mb-6 italic border-l-4 border-sky-300 pl-4">
                {post.excerpt}
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 mb-6">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-sky-500" />
                  <span className="font-medium text-slate-700">{post.author}</span>
                </span>
                <span className="w-px h-4 bg-slate-200 hidden sm:block" />
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-sky-500" />
                  {formattedDate}
                </span>
                <span className="w-px h-4 bg-slate-200 hidden sm:block" />
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-500" />
                  {post.readTime} đọc
                </span>
                <span className="ml-auto flex items-center gap-1.5 text-sky-600 font-medium cursor-pointer hover:text-sky-800 transition-colors select-none">
                  <Share2 className="w-4 h-4" />
                  Chia sẻ
                </span>
              </div>

              {/* Tags preview */}
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-white border border-sky-100 text-sky-600 px-2.5 py-1 rounded-full font-medium shadow-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT — featured image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-sky-100/80 border border-sky-100 w-full">
              <Image
                src={
                  post.image ||
                  (() => {
                    const cat = post.category.toLowerCase();
                    if (cat.includes("implant")) return "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg";
                    if (cat.includes("niềng") || cat.includes("chinh nha")) return "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg";
                    if (cat.includes("sứ") || cat.includes("thẩm mỹ")) return "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg";
                    if (cat.includes("nha chu")) return "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg";
                    return "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg";
                  })()
                }
                alt={`${post.title} — Nha Khoa Tâm An Nam Định`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
              />
              {/* Gradient overlay bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              {/* Badge */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl text-xs font-semibold text-sky-700 shadow-lg border border-sky-100">
                  <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                  Nha Khoa Tâm An Nam Định
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT + SIDEBAR ─────────────────── */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1fr_320px] gap-12 items-start">

            {/* ── ARTICLE ─────────────────────────── */}
            <article>
              {/* Table of contents — mobile only (collapsed) */}
              {headings.length > 2 && (
                <details className="lg:hidden mb-8 border border-sky-100 rounded-2xl bg-sky-50 group">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-semibold text-slate-800 list-none">
                    <span className="flex items-center gap-2 text-sm">
                      📋 Xem mục lục bài viết
                    </span>
                    <ChevronRight className="w-4 h-4 text-sky-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="px-5 pb-4">
                    <ol className="space-y-1.5 mt-2">
                      {headings.filter(h => h.level === 2).map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="flex items-start gap-2 text-sm text-slate-600 hover:text-sky-700 py-1"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                </details>
              )}

              {/* Article content */}
              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: processedContent }}
              />

              {/* ── TAGS ──────────────────────────── */}
              <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-slate-400" />
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Chủ đề</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 hover:border-sky-300 px-3 py-1.5 rounded-full cursor-pointer transition-colors font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── AUTHOR BOX ────────────────────── */}
              <div className="mt-10 p-6 bg-gradient-hero border border-sky-100 rounded-2xl flex items-start gap-5">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-md">
                  <Image
                    src="/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg"
                    alt="Đội ngũ bác sĩ Nha Khoa Tâm An Nam Định"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 mb-0.5">{post.author}</p>
                  <p className="text-xs text-sky-600 font-semibold mb-2">
                    Phòng Khám Nha Khoa Tâm An — Nam Định
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Đội ngũ bác sĩ tốt nghiệp Đại học Y, hơn 10 năm kinh nghiệm điều trị nha khoa tại Nam Định. Chuyên gia Implant Flapless Nhật Bản, CAD/CAM và chỉnh nha hiện đại.
                  </p>
                </div>
              </div>

              {/* ── BACK LINK ─────────────────────── */}
              <div className="mt-8 flex items-center justify-between">
                <Link
                  href="/kien-thuc-nha-khoa"
                  className="inline-flex items-center gap-2 text-sky-600 font-medium hover:text-sky-800 transition-colors text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Xem tất cả bài viết
                </Link>
                <Link
                  href="/lien-he"
                  className="inline-flex items-center gap-2 bg-gradient-medical text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Đặt Lịch Miễn Phí
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* ── SIDEBAR ─────────────────────────── */}
            <aside className="space-y-6 lg:sticky lg:top-24">

              {/* Table of Contents */}
              {headings.length > 2 && (
                <div className="hidden lg:block">
                  <TableOfContents headings={headings} />
                </div>
              )}

              {/* CTA box */}
              <div className="bg-gradient-medical rounded-2xl p-6 text-white overflow-hidden relative">
                <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
                <div className="absolute -left-4 -bottom-6 w-24 h-24 rounded-full bg-white/5" />
                <div className="relative">
                  <p className="text-sky-100 text-xs font-semibold uppercase tracking-wider mb-2">
                    Nha Khoa Tâm An
                  </p>
                  <h3 className="font-bold text-xl mb-2 leading-tight">Tư Vấn Miễn Phí</h3>
                  <p className="text-sky-100 text-sm mb-5 leading-relaxed">
                    Câu hỏi về sức khỏe răng miệng? Đặt lịch tư vấn miễn phí + chụp X-quang miễn phí với bác sĩ Tâm An.
                  </p>
                  <a
                    href="tel:0912606258"
                    className="flex items-center justify-center gap-2 w-full bg-white text-sky-700 font-bold py-3 rounded-xl hover:bg-sky-50 transition-colors mb-3 text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    0912 606 258
                  </a>
                  <Link
                    href="/lien-he"
                    className="flex items-center justify-center gap-2 w-full border border-white/40 text-white font-semibold py-3 rounded-xl hover:bg-white/10 transition-colors text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Đặt Lịch Online
                  </Link>
                </div>
              </div>

              {/* Related posts */}
              {related.length > 0 && (
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                    Bài Viết Liên Quan
                  </h3>
                  <div className="space-y-3">
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/${r.slug}`}
                        className="group flex items-start gap-3"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-sky-50">
                          {r.image ? (
                            <Image
                              src={r.image}
                              alt={r.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="64px"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-medical flex items-center justify-center">
                              <span className="text-xl">🦷</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-700 group-hover:text-sky-600 transition-colors line-clamp-2 leading-tight">
                            {r.title}
                          </p>
                          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {r.readTime}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Services quick links */}
              <div className="bg-white border border-sky-100 rounded-2xl p-5">
                <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">
                  Dịch Vụ Nha Khoa
                </h3>
                <ul className="space-y-1.5">
                  {[
                    { label: "Trồng Răng Implant", href: "/dich-vu/trong-rang-implant", emoji: "🦷" },
                    { label: "Niềng Răng Chỉnh Nha", href: "/dich-vu/chinh-nha-nieng-rang", emoji: "😁" },
                    { label: "Răng Sứ Thẩm Mỹ", href: "/dich-vu/rang-su-tham-my", emoji: "✨" },
                    { label: "Tẩy Trắng Răng", href: "/dich-vu/tay-trang-rang", emoji: "⭐" },
                    { label: "Nhổ Răng Khôn", href: "/dich-vu/nho-rang-khon", emoji: "🔬" },
                  ].map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="flex items-center gap-3 text-sm text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors py-2 px-3 rounded-xl group"
                      >
                        <span className="text-base">{s.emoji}</span>
                        <span className="flex-1">{s.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-sky-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── RELATED POSTS ROW (mobile) ─────────────── */}
      {related.length > 0 && (
        <section className="py-12 bg-slate-50 border-t border-slate-100">
          <div className="container-custom">
            <h2
              className="text-2xl font-bold text-slate-900 mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Bài Viết <span className="text-gradient-medical">Liên Quan</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.slice(0, 3).map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}`}
                  className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-sky-200 transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden bg-sky-50">
                    {r.image ? (
                      <Image
                        src={r.image}
                        alt={r.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
                        <span className="text-5xl">🦷</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-sky-700 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                      {r.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors line-clamp-2 leading-snug">
                      {r.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{r.excerpt}</p>
                    <div className="flex items-center gap-1 text-sky-600 font-medium text-sm mt-4">
                      Đọc tiếp <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data/blog-posts";
import { getBreadcrumbSchema } from "@/lib/schema";
import BlogFilter from "./BlogFilter";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kiến Thức Nha Khoa | Nha Khoa Tâm An Nam Định",
  description:
    "Bài viết kiến thức nha khoa từ chuyên gia Nha Khoa Tâm An: chăm sóc răng miệng, implant, niềng răng, răng sứ và nhiều chủ đề hữu ích khác.",
  alternates: { canonical: "/kien-thuc-nha-khoa" },
};

export default function KienThucPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Kiến Thức Nha Khoa", url: absoluteUrl("/kien-thuc-nha-khoa") },
  ]);

  const featured = blogPosts[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── HERO ──────────────────────────────────── */}
      <section className="pt-32 pb-12 bg-gradient-hero">
        <div className="container-custom text-center">
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Từ Đội Ngũ Chuyên Gia
          </span>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Kiến Thức{" "}
            <span className="text-gradient-medical">Nha Khoa</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
            Bài viết kiến thức hữu ích từ đội ngũ bác sĩ Nha Khoa Tâm An,
            giúp bạn chăm sóc sức khỏe răng miệng tốt nhất.
          </p>

          {/* Stats bar */}
          <div className="inline-flex flex-wrap justify-center gap-6 bg-white/80 border border-sky-100 rounded-2xl px-8 py-4 shadow-sm text-sm">
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="text-sky-500 font-bold text-base">📝</span>
              <strong>{blogPosts.length}</strong> bài viết
            </span>
            <span className="w-px bg-sky-100 hidden sm:block" />
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="text-sky-500 font-bold text-base">🎓</span>
              Bác sĩ tốt nghiệp Đại học Y
            </span>
            <span className="w-px bg-sky-100 hidden sm:block" />
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="text-sky-500 font-bold text-base">🆓</span>
              Miễn phí tư vấn
            </span>
          </div>
        </div>
      </section>

      {/* ── FEATURED POST ─────────────────────────── */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1 h-6 rounded-full bg-gradient-medical" />
            <h2 className="text-lg font-bold text-slate-800" style={{ fontFamily: "var(--font-heading)" }}>
              Bài Viết Nổi Bật
            </h2>
          </div>

          <Link
            href={`/${featured.slug}`}
            className="group grid lg:grid-cols-2 gap-0 bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-sky-100/60 hover:border-sky-200 transition-all duration-400"
          >
            {/* Featured image */}
            <div className="relative aspect-video lg:aspect-auto min-h-[260px] overflow-hidden">
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-sky-50 to-blue-100 flex items-center justify-center">
                  <span className="text-8xl drop-shadow-sm">🦷</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
              {/* Category pill on image */}
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-sky-700 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-sky-200">
                  {featured.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  {new Date(featured.date).toLocaleDateString("vi-VN")}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  {featured.readTime} đọc
                </span>
              </div>

              <h2
                className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-sky-700 transition-colors"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {featured.title}
              </h2>
              <p className="text-slate-500 leading-relaxed mb-6 line-clamp-3">
                {featured.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {featured.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-xs bg-sky-50 text-sky-600 border border-sky-100 px-2.5 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 bg-gradient-medical text-white text-sm font-semibold px-5 py-2.5 rounded-xl group-hover:opacity-90 transition-opacity shrink-0">
                  Đọc ngay
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── CATEGORY FILTER + GRID ─────────────────── */}
      <BlogFilter posts={blogPosts} />
    </>
  );
}

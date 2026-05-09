'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/data/blog-posts";

const allCategories = [
  "Tất Cả",
  "Chăm Sóc Răng Miệng",
  "Implant",
  "Niềng Răng",
  "Răng Sứ",
  "Bệnh Lý Răng Miệng",
  "Nha Khoa Trẻ Em",
  "Kiến Thức Chung",
];

const categoryEmoji: Record<string, string> = {
  "Chăm Sóc Răng Miệng": "🦷",
  "Implant": "⚙️",
  "Niềng Răng": "😁",
  "Răng Sứ": "✨",
  "Bệnh Lý Răng Miệng": "🔬",
  "Nha Khoa Trẻ Em": "👶",
  "Kiến Thức Chung": "📖",
};

interface Props {
  posts: BlogPost[];
}

export default function BlogFilter({ posts }: Props) {
  const [selectedCategory, setSelectedCategory] = useState("Tất Cả");

  const restPosts = posts.slice(1);
  const filteredPosts =
    selectedCategory === "Tất Cả"
      ? restPosts
      : restPosts.filter((p) => p.category === selectedCategory);

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-custom">

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer select-none ${
                cat === selectedCategory
                  ? "bg-sky-600 text-white border-sky-600 shadow-sm shadow-sky-200"
                  : "bg-white border-slate-200 text-slate-600 hover:border-sky-400 hover:text-sky-700 hover:bg-sky-50"
              }`}
            >
              {categoryEmoji[cat] && (
                <span className="text-base leading-none">{categoryEmoji[cat]}</span>
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Blog grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <span className="text-5xl block mb-4">🔍</span>
            <p className="text-lg font-medium">Chưa có bài viết trong danh mục này.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/${post.slug}`}
                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-200 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Card thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-sky-50">
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center">
                      <span className="text-5xl drop-shadow-sm">
                        {categoryEmoji[post.category] || "🦷"}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-sky-700 text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(post.date).toLocaleDateString("vi-VN")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2
                    className="font-bold text-slate-900 mb-2.5 group-hover:text-sky-700 transition-colors line-clamp-2 leading-snug"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[11px] bg-sky-50 text-sky-600 px-2 py-0.5 rounded-full border border-sky-100">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-sky-600 font-semibold text-sm group-hover:gap-2 transition-all">
                      Đọc <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 text-center p-10 bg-gradient-hero rounded-3xl border border-sky-100">
          <h3
            className="text-2xl font-bold text-slate-900 mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Cần tư vấn trực tiếp từ bác sĩ?
          </h3>
          <p className="text-slate-500 mb-6 max-w-xl mx-auto">
            Đặt lịch khám miễn phí tại Nha Khoa Tâm An. Tư vấn chuyên sâu, chụp X-quang miễn phí.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0912606258"
              className="inline-flex items-center justify-center gap-2 bg-gradient-medical text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/20"
            >
              📞 Gọi ngay: 0912 606 258
            </a>
            <Link
              href="/lien-he"
              className="inline-flex items-center justify-center gap-2 bg-white border border-sky-200 text-sky-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-sky-50 transition-colors"
            >
              Đặt lịch online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

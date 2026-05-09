import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Clock, Calendar } from "lucide-react";
import { blogPosts } from "@/lib/data/blog-posts";

const categoryColors: Record<string, string> = {
  "Chăm Sóc Răng Miệng": "bg-green-50 text-green-700",
  "Implant": "bg-blue-50 text-blue-700",
  "Niềng Răng": "bg-purple-50 text-purple-700",
  "Răng Sứ": "bg-pink-50 text-pink-700",
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function BlogPreviewSection() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="py-16 bg-slate-50">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-1 h-5 rounded-full bg-gradient-medical" />
              <span className="text-sm font-semibold text-sky-600 uppercase tracking-wider">
                Kiến Thức Từ Chuyên Gia
              </span>
            </div>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Kiến Thức <span className="text-gradient-medical">Nha Khoa</span>
            </h2>
          </div>
          <Link
            href="/kien-thuc-nha-khoa"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors"
          >
            Xem tất cả <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/kien-thuc-nha-khoa/${post.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-sky-100 to-blue-50 flex items-center justify-center">
                    <span className="text-4xl">🦷</span>
                  </div>
                )}
                <span
                  className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
                    categoryColors[post.category] ?? "bg-sky-50 text-sky-700"
                  }`}
                >
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3
                  className="font-bold text-slate-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-sky-700 transition-colors"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {post.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                  <span className="text-sky-600 font-semibold flex items-center gap-0.5">
                    Đọc ngay <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/kien-thuc-nha-khoa"
            className="text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors"
          >
            Xem tất cả bài viết <ChevronRight className="w-4 h-4 inline" />
          </Link>
        </div>
      </div>
    </section>
  );
}

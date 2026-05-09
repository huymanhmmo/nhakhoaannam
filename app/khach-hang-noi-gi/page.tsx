import type { Metadata } from "next";
import Image from "next/image";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import CTASection from "@/components/home/CTASection";
import { getBreadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Khách Hàng Nói Gì | Nha Khoa Tâm An Nam Định",
  description:
    "Đánh giá và phản hồi thực tế từ hơn 5.000 khách hàng của Phòng Khám Nha Khoa Tâm An Nam Định. Xem nhận xét thực tế về chất lượng dịch vụ.",
  alternates: { canonical: "/khach-hang-noi-gi" },
};

const stats = [
  { value: "5.000+", label: "Khách hàng hài lòng" },
  { value: "5.0 / 5.0", label: "Đánh giá trung bình" },
  { value: "98%", label: "Sẽ giới thiệu bạn bè" },
  { value: "10+", label: "Năm kinh nghiệm" },
];

const platforms = [
  { name: "Google Maps", stars: 5, count: "200+" },
  { name: "Facebook", stars: 5, count: "500+" },
  { name: "Zalo OA", stars: 5, count: "1.000+" },
];

export default function KhachHangPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Khách Hàng Nói Gì", url: absoluteUrl("/khach-hang-noi-gi") },
  ]);

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Nha Khoa Tâm An",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
    review: testimonials.map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: { "@type": "Rating", ratingValue: String(t.rating), bestRating: "5" },
      reviewBody: t.content,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />

      {/* ── HERO ──────────────────────────────────── */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-custom text-center">
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Đánh Giá Thực Tế
          </span>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Khách Hàng{" "}
            <span className="text-gradient-medical">Nói Gì?</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-10">
            Niềm tin của hơn 5.000 khách hàng là động lực lớn nhất để chúng tôi
            không ngừng cải thiện chất lượng dịch vụ mỗi ngày.
          </p>

          {/* Star rating display */}
          <div className="inline-flex flex-col items-center gap-3 bg-white border border-sky-100 rounded-3xl px-10 py-6 shadow-sm">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-8 h-8 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-4xl font-black text-slate-900">5.0 <span className="text-xl font-medium text-slate-400">/ 5.0</span></div>
            <p className="text-sm text-slate-500 font-medium">Dựa trên 5.000+ đánh giá thực tế</p>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────── */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl bg-sky-50 border border-sky-100">
                <div className="text-3xl font-black text-sky-700 mb-1">{s.value}</div>
                <div className="text-sm text-slate-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS GRID ──────────────────────────── */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-200 hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-5">
                  <Quote className="absolute -top-1 -left-1 w-6 h-6 text-sky-200" />
                  <p className="text-slate-600 text-sm leading-relaxed pl-4 italic">
                    &ldquo;{t.content}&rdquo;
                  </p>
                </div>

                {/* Service badge */}
                <div className="mb-4">
                  <span className="inline-flex items-center gap-1 text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2.5 py-1 rounded-full font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    {t.service}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-gradient-medical flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar ? (
                      <Image
                        src={t.avatar}
                        alt={`Khách hàng ${t.name} — Nha Khoa Tâm An Nam Định`}
                        width={44}
                        height={44}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      t.name.split(" ").slice(-1)[0][0]
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 text-sm truncate">{t.name}</p>
                    <p className="text-xs text-slate-500 truncate">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLATFORMS ─────────────────────────────── */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="container-custom">
          <h2
            className="text-2xl font-bold text-slate-900 text-center mb-8"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Đánh giá trên các nền tảng
          </h2>
          <div className="grid sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
            {platforms.map((p) => (
              <div key={p.name} className="bg-white rounded-2xl border border-slate-100 p-5 text-center shadow-sm">
                <p className="font-bold text-slate-900 mb-2">{p.name}</p>
                <div className="flex justify-center gap-0.5 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-500">{p.count} đánh giá</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL PHOTO BANNER ─────────────────────── */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden h-64 sm:h-80">
            <Image
              src="/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg"
              alt="Phòng khám Nha Khoa Tâm An Nam Định đông khách, được tin tưởng bởi hơn 5.000 bệnh nhân"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-900/70 via-sky-900/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container-custom text-white">
                <p className="text-sky-200 text-sm font-semibold uppercase tracking-wider mb-2">
                  Nha Khoa Tâm An — Nam Định
                </p>
                <h3
                  className="text-2xl sm:text-3xl font-bold mb-4 max-w-md"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Hơn 5.000 khách hàng đã tin tưởng chúng tôi
                </h3>
                <p className="text-sky-100 text-sm max-w-sm">
                  Mỗi nụ cười của khách hàng là phần thưởng lớn nhất — đó là lý do chúng tôi làm việc mỗi ngày.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

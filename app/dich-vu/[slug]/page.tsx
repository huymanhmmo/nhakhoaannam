import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Check, ChevronRight, Clock, Syringe, HeartPulse, AlertTriangle,
  Phone, Calendar, CheckCircle2, Star, ArrowRight, Info,
} from "lucide-react";
import { ButtonLink, ButtonAnchor } from "@/components/ui/button-link";
import { services, getServiceBySlug } from "@/lib/data/services";
import { testimonials } from "@/lib/data/testimonials";
import { clinicInfo } from "@/lib/data/clinic";
import CTASection from "@/components/home/CTASection";
import { getFAQSchema, getBreadcrumbSchema, getClinicSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} tại Nam Định | Nha Khoa Tâm An`,
    description: `${service.fullDesc.slice(0, 145)}… Tư vấn & X-quang miễn phí. Hotline: ${clinicInfo.phone}.`,
    alternates: { canonical: `/dich-vu/${slug}` },
    openGraph: {
      title: `${service.title} | Nha Khoa Tâm An Nam Định`,
      description: service.fullDesc.slice(0, 160),
      images: [{ url: service.image, width: 1200, height: 630 }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const testimonial = service.testimonialId
    ? testimonials.find((t) => t.id === service.testimonialId)
    : undefined;

  const faqSchema = getFAQSchema(service.faqs);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Dịch Vụ", url: absoluteUrl("/dich-vu") },
    { name: service.title, url: absoluteUrl(`/dich-vu/${slug}`) },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ── BREADCRUMB ──────────────────────────────── */}
      <div className="pt-24 bg-gradient-hero">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm text-slate-500 pb-5 flex-wrap">
            <Link href="/" className="hover:text-sky-600 transition-colors">Trang Chủ</Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <Link href="/dich-vu" className="hover:text-sky-600 transition-colors">Dịch Vụ</Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-slate-800 font-medium">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* ── HERO ────────────────────────────────────── */}
      <section className="pb-16 bg-gradient-hero">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              {service.category && (
                <span className="inline-block text-xs font-bold text-sky-600 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  {service.category}
                </span>
              )}
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-bold text-slate-900 mb-5 leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {service.title}
              </h1>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">{service.fullDesc}</p>

              {/* Quick info chips */}
              {(service.duration || service.anesthesia || service.recovery) && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {service.duration && (
                    <div className="flex items-center gap-1.5 text-sm text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                      <Clock className="w-3.5 h-3.5 text-sky-500" />
                      <span>{service.duration}</span>
                    </div>
                  )}
                  {service.anesthesia && (
                    <div className="flex items-center gap-1.5 text-sm text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                      <Syringe className="w-3.5 h-3.5 text-sky-500" />
                      <span>{service.anesthesia}</span>
                    </div>
                  )}
                  {service.recovery && (
                    <div className="flex items-center gap-1.5 text-sm text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                      <HeartPulse className="w-3.5 h-3.5 text-sky-500" />
                      <span>Phục hồi: {service.recovery}</span>
                    </div>
                  )}
                </div>
              )}

              {service.priceFrom && (
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-5 py-3 mb-7">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">Giá từ:</span>
                  <span className="text-lg font-bold">{service.priceFrom}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <ButtonLink
                  href="/lien-he"
                  className="bg-gradient-medical text-white h-12 px-7 font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 rounded-xl"
                >
                  <Calendar className="w-4 h-4" />
                  Đặt Lịch Miễn Phí
                </ButtonLink>
                <ButtonAnchor
                  href={clinicInfo.phoneHref}
                  variant="outline"
                  className="border-sky-200 bg-white text-sky-700 hover:bg-sky-50 h-12 px-6 inline-flex items-center justify-center gap-2 rounded-xl"
                >
                  <Phone className="w-4 h-4" />
                  {clinicInfo.phone}
                </ButtonAnchor>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-sky-100 shadow-2xl shadow-sky-100/60 hidden lg:block">
              <Image
                src={service.image}
                alt={`${service.title} tại Nha Khoa Tâm An Nam Định`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-sky-100">
                <p className="text-xs font-semibold text-sky-600 uppercase tracking-wide mb-1">Nha Khoa Tâm An</p>
                <p className="text-sm font-bold text-slate-900">{service.title} — Công nghệ tiên tiến</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────── */}
      {service.stats && (
        <section className="py-10 bg-white border-y border-slate-100">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {service.stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-black text-sky-700 mb-1">{s.value}</div>
                  <div className="text-sm text-slate-500 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── LONG CONTENT + INDICATIONS ──────────────── */}
      {(service.longContent || service.indications) && (
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Rich content */}
              {service.longContent && (
                <div className="lg:col-span-2 space-y-5">
                  <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-heading)" }}>
                    Tổng Quan Về {service.title}
                  </h2>
                  {service.longContent.map((para, i) => (
                    <p key={i} className="text-slate-600 leading-relaxed">{para}</p>
                  ))}
                </div>
              )}

              {/* Indications */}
              {service.indications && (
                <div>
                  <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Info className="w-5 h-5 text-sky-600" />
                      <h3 className="font-bold text-slate-900">Bạn Cần Dịch Vụ Này Khi</h3>
                    </div>
                    <ul className="space-y-3">
                      {service.indications.map((ind) => (
                        <li key={ind} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── BENEFITS + TECHNOLOGY ───────────────────── */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-7" style={{ fontFamily: "var(--font-heading)" }}>
                Lợi Ích Nổi Bật
              </h2>
              <div className="space-y-3">
                {service.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-100">
                    <div className="w-6 h-6 rounded-full bg-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-slate-700 text-sm leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>

              {service.technology && (
                <div className="mt-8">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm uppercase tracking-wider text-sky-700">
                    Công Nghệ Sử Dụng
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.technology.map((tech) => (
                      <span key={tech} className="px-3 py-1.5 bg-white border border-sky-200 text-sky-700 rounded-full text-sm font-medium shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Process */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-7" style={{ fontFamily: "var(--font-heading)" }}>
                Quy Trình Điều Trị
              </h2>
              <div className="space-y-0">
                {service.process.map((step, i) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-medical flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-md">
                        {step.step}
                      </div>
                      {i < service.process.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-sky-300 to-sky-100 my-2" />
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-semibold text-slate-900 mb-1">{step.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY TÂM AN ──────────────────────────────── */}
      {service.whyTamAn && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <span className="text-sm font-semibold text-sky-600 uppercase tracking-wider">Tại Sao Chọn Tâm An</span>
              <h2 className="text-2xl font-bold text-slate-900 mt-2" style={{ fontFamily: "var(--font-heading)" }}>
                Điểm Khác Biệt Của Chúng Tôi
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {service.whyTamAn.map((item) => (
                <div key={item.title} className="bg-gradient-to-br from-sky-50 to-white border border-sky-100 rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-sky-100/60 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-sky-600 flex items-center justify-center mx-auto mb-4">
                    <div className="w-7 h-7 text-white">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── COMPARISON TABLE ────────────────────────── */}
      {service.compare && (
        <section className="section-padding bg-slate-50">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center" style={{ fontFamily: "var(--font-heading)" }}>
              {service.compare.title}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-sky-600 text-white">
                    {service.compare.headers.map((h) => (
                      <th key={h} className="text-left px-5 py-4 font-semibold first:rounded-tl-2xl last:rounded-tr-2xl">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {service.compare.rows.map((row, i) => (
                    <tr key={row.name} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-5 py-4 font-semibold text-slate-900">{row.name}</td>
                      {row.values.map((v, j) => (
                        <td key={j} className="px-5 py-4 text-slate-600">{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ── PRICING TABLE ────────────────────────────── */}
      {service.pricing && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-heading)" }}>
                  Bảng Giá Tham Khảo
                </h2>
                <p className="text-slate-500 text-sm mt-2">Giá có thể thay đổi theo từng ca bệnh cụ thể. Tư vấn miễn phí.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                {service.pricing.map((item, i) => (
                  <div
                    key={item.name}
                    className={`flex items-center justify-between gap-4 px-5 py-4 ${
                      item.highlight
                        ? "bg-sky-50 border-l-4 border-sky-500"
                        : i % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/60"
                    }`}
                  >
                    <div>
                      <p className={`font-medium ${item.highlight ? "text-sky-800" : "text-slate-800"}`}>
                        {item.name}
                        {item.highlight && (
                          <span className="ml-2 text-xs bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-normal">Phổ biến</span>
                        )}
                      </p>
                      {item.note && <p className="text-xs text-slate-400 mt-0.5">{item.note}</p>}
                    </div>
                    <div className={`text-right shrink-0 font-bold ${item.highlight ? "text-sky-700" : "text-slate-900"}`}>
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 text-center mt-3 flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5" />
                Giá trên chưa bao gồm thuốc, vật liệu tiêu hao. Báo giá chính xác sau khi khám.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY ──────────────────────────────────── */}
      {service.gallery && service.gallery.length > 0 && (
        <section className="section-padding bg-slate-50">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center" style={{ fontFamily: "var(--font-heading)" }}>
              Hình Ảnh Thực Tế Tại Phòng Khám
            </h2>
            <div className={`grid gap-4 ${service.gallery.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {service.gallery.map((src, i) => (
                <div key={src} className={`relative overflow-hidden rounded-2xl ${i === 0 && service.gallery!.length >= 3 ? "sm:row-span-1" : ""}`}>
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={src}
                      alt={`${service.title} tại Nha Khoa Tâm An Nam Định — hình ảnh thực tế ${i + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── AFTERCARE + WARNING SIGNS ────────────────── */}
      {(service.aftercare || service.warningsigns || service.contraindications) && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Aftercare */}
              {service.aftercare && (
                <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <h3 className="font-bold text-slate-900">Hướng Dẫn Chăm Sóc Sau Điều Trị</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {service.aftercare.map((care) => (
                      <li key={care} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{care}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Warning signs OR Contraindications */}
              {(service.warningsigns || service.contraindications) && (
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <h3 className="font-bold text-slate-900">
                      {service.warningsigns ? "Dấu Hiệu Cần Khám Ngay" : "Trường Hợp Chống Chỉ Định"}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {(service.warningsigns || service.contraindications || []).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIAL ──────────────────────────────── */}
      {testimonial && (
        <section className="py-14 bg-gradient-to-br from-sky-600 to-sky-800">
          <div className="container-custom">
            <div className="max-w-2xl mx-auto text-center">
              <div className="flex justify-center gap-1 mb-4">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-white text-lg font-medium leading-relaxed italic mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                {testimonial.avatar && (
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/50">
                    <Image src={testimonial.avatar} alt={testimonial.name} width={48} height={48} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="text-left">
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sky-200 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ──────────────────────────────────────── */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center" style={{ fontFamily: "var(--font-heading)" }}>
              Câu Hỏi Thường Gặp
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden group shadow-sm"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer font-semibold text-slate-900 list-none hover:text-sky-600 transition-colors">
                    <span>{faq.q}</span>
                    <ChevronRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-open:rotate-90 text-sky-500" />
                  </summary>
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ─────────────────────────── */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container-custom">
          <h2 className="text-xl font-bold text-slate-900 mb-6 text-center" style={{ fontFamily: "var(--font-heading)" }}>
            Dịch Vụ Liên Quan
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {services
              .filter((s) => s.slug !== slug)
              .slice(0, 3)
              .map((s) => (
                <Link
                  key={s.id}
                  href={`/dich-vu/${s.slug}`}
                  className="group flex items-center gap-3 p-4 bg-slate-50 hover:bg-sky-50 border border-slate-100 hover:border-sky-200 rounded-xl transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-100 group-hover:bg-sky-500 flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="w-4 h-4 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-900 group-hover:text-sky-700 transition-colors">{s.title}</p>
                    {s.priceFrom && <p className="text-xs text-amber-600 font-medium">Từ {s.priceFrom}</p>}
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

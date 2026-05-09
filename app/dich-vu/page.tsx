import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Stethoscope, Sparkles, Shield, Smile, GitBranch, Star, Diamond, Heart } from "lucide-react";
import { services } from "@/lib/data/services";
import CTASection from "@/components/home/CTASection";
import { getBreadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dịch Vụ Nha Khoa | Nha Khoa Tâm An Nam Định",
  description:
    "8 dịch vụ nha khoa toàn diện: Trồng răng Implant, Niềng răng, Răng sứ thẩm mỹ, Tẩy trắng, Nhổ răng khôn, Nha chu. Công nghệ Nhật Bản.",
  alternates: { canonical: "/dich-vu" },
};

const iconMap: Record<string, React.ElementType> = {
  Stethoscope, Sparkles, Shield, Smile, GitBranch, Star, Diamond, Heart,
};

export default function DichVuPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Dịch Vụ", url: absoluteUrl("/dich-vu") },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Dịch Vụ Nha Khoa{" "}
            <span className="text-gradient-medical">Toàn Diện</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            8 chuyên khoa nha khoa với công nghệ hiện đại nhất, đội ngũ bác sĩ
            chuyên sâu và chi phí hợp lý.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Heart;
              return (
                <Link
                  key={service.id}
                  href={`/dich-vu/${service.slug}`}
                  className="group bg-white rounded-2xl border border-slate-100 p-7 hover:border-sky-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center mb-5 group-hover:bg-sky-500 transition-colors">
                    <Icon className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                  {service.priceFrom && (
                    <p className="text-sm font-semibold text-amber-600 mb-4">
                      Từ {service.priceFrom}
                    </p>
                  )}
                  <ul className="space-y-1 mb-5">
                    {service.benefits.slice(0, 3).map((b) => (
                      <li key={b} className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2 text-sm font-semibold text-sky-600">
                    Xem chi tiết <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

import type { Metadata } from "next";
import { pricingData } from "@/lib/data/pricing";
import PricingTabs from "@/components/shared/PricingTabs";
import CTASection from "@/components/home/CTASection";
import { getBreadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bảng Giá Dịch Vụ Nha Khoa | Nha Khoa Tâm An Nam Định",
  description:
    "Bảng giá chi tiết các dịch vụ nha khoa tại Tâm An: Implant từ 12 triệu, Niềng răng từ 25 triệu, Răng sứ từ 1 triệu/răng. Tư vấn miễn phí.",
  alternates: { canonical: "/bang-gia" },
};

const breadcrumbs = [
  { name: "Trang Chủ", url: absoluteUrl("/") },
  { name: "Bảng Giá", url: absoluteUrl("/bang-gia") },
];

export default function BangGiaPage() {
  const schema = getBreadcrumbSchema(breadcrumbs);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-custom text-center">
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Chi Phí Rõ Ràng
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Bảng Giá{" "}
            <span className="text-gradient-medical">Dịch Vụ Nha Khoa</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
            Bảng giá công khai, minh bạch. Tư vấn và chụp X-quang hoàn toàn miễn phí.
            Nhiều lựa chọn phù hợp mọi ngân sách.
          </p>
          <div className="inline-flex items-center gap-3 bg-sky-100 border border-sky-200 text-sky-700 rounded-full px-6 py-3">
            <span className="font-semibold">✓ Khám & Tư vấn MIỄN PHÍ</span>
            <span className="opacity-50">|</span>
            <span className="font-semibold">✓ X-quang toàn cảnh chỉ 90.000đ</span>
          </div>
        </div>
      </section>

      {/* Pricing tabs */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <PricingTabs data={pricingData} />
        </div>
      </section>

      {/* Notes */}
      <section className="py-8 bg-sky-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h3 className="font-semibold text-slate-900 mb-3">Lưu ý về bảng giá:</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Giá trên chưa bao gồm thuốc và vật liệu tiêu hao (nếu có thêm)</li>
              <li>• Giá chính thức sẽ được báo sau khi khám và chụp phim</li>
              <li>• Bảng giá có thể thay đổi, vui lòng liên hệ để cập nhật mới nhất</li>
              <li>• Hỗ trợ trả góp 0% cho các dịch vụ trên 10 triệu đồng</li>
            </ul>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import CTASection from "@/components/home/CTASection";
import { getBreadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hình Ảnh Thực Tế | Nha Khoa Tâm An Nam Định",
  description:
    "Hình ảnh thực tế phòng khám hiện đại, đội ngũ bác sĩ chuyên nghiệp và kết quả điều trị tại Nha Khoa Tâm An Nam Định 233B Trần Nhật Duật.",
  alternates: { canonical: "/hinh-anh" },
};

const clinicImages = [
  {
    src: "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    alt: "Nội thất phòng khám Nha Khoa Tâm An Nam Định hiện đại, sạch sẽ, thiết bị tiên tiến",
    caption: "Phòng điều trị tiêu chuẩn Nhật Bản",
  },
  {
    src: "/images/mat-tien-phong-kham-nha-khoa-tam-an-233b-tran-nhat-duat-nam-dinh.jpg",
    alt: "Mặt tiền phòng khám Nha Khoa Tâm An tại 233B Trần Nhật Duật TP Nam Định",
    caption: "233B Trần Nhật Duật, TP Nam Định",
  },
  {
    src: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Khách hàng hài lòng sau điều trị tại Nha Khoa Tâm An Nam Định",
    caption: "Khách hàng hài lòng tại Nha Khoa Tâm An",
  },
  {
    src: "/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Phòng khám Nha Khoa Tâm An Nam Định đông khách, uy tín, chuyên nghiệp",
    caption: "Không gian tiếp đón khách hàng thân thiện",
  },
];

const teamImages = [
  {
    src: "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Bác sĩ trưởng Nha Khoa Tâm An Nam Định — chuyên gia Implant Flapless Nhật Bản",
    caption: "Bác Sĩ Phụ Trách — Chuyên Gia Implant",
  },
  {
    src: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Bác sĩ Nha Khoa Tâm An đang điều trị cho bệnh nhân với thiết bị hiện đại",
    caption: "Điều trị chuyên sâu với thiết bị tiên tiến",
  },
  {
    src: "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    alt: "Đội ngũ bác sĩ Nha Khoa Tâm An Nam Định chuyên nghiệp, tốt nghiệp Đại học Y",
    caption: "Đội ngũ bác sĩ tốt nghiệp Đại học Y",
  },
  {
    src: "/images/og-image-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Toàn bộ đội ngũ Nha Khoa Tâm An Nam Định — hơn 10 năm kinh nghiệm",
    caption: "Đội ngũ Tâm An — hơn 10 năm kinh nghiệm",
  },
];

const treatmentImages = [
  {
    src: "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg",
    alt: "Bác sĩ trồng răng Implant Flapless kết hợp X-quang Conebeam CT tại Nha Khoa Tâm An",
    caption: "Implant Flapless Nhật Bản — chính xác tuyệt đối",
  },
  {
    src: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Khách hàng hài lòng sau khi điều trị tại Nha Khoa Tâm An Nam Định",
    caption: "5.000+ khách hàng hài lòng",
  },
];

export default function HinhAnhPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Hình Ảnh Thực Tế", url: absoluteUrl("/hinh-anh") },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-custom text-center">
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Minh Bạch & Chuyên Nghiệp
          </span>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Hình Ảnh{" "}
            <span className="text-gradient-medical">Thực Tế</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Cơ sở vật chất, đội ngũ bác sĩ và kết quả điều trị thực tế
            tại Nha Khoa Tâm An Nam Định — minh bạch, không chỉnh sửa.
          </p>
        </div>
      </section>

      {/* Phòng khám & Cơ sở vật chất */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mb-10">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Phòng Khám &{" "}
              <span className="text-gradient-medical">Cơ Sở Vật Chất</span>
            </h2>
            <p className="text-slate-500">
              Không gian điều trị vô trùng, trang thiết bị nhập khẩu Nhật Bản — Mỹ — Đức.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {clinicImages.map((img) => (
              <div
                key={img.src}
                className="group rounded-2xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300"
              >
                <div className="relative aspect-square">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-3 bg-white">
                  <p className="text-xs font-medium text-slate-600 text-center">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Đội ngũ bác sĩ */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="mb-10">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Đội Ngũ{" "}
              <span className="text-gradient-medical">Bác Sĩ Chuyên Nghiệp</span>
            </h2>
            <p className="text-slate-500">
              Bác sĩ tốt nghiệp Đại học Y, được đào tạo chuyên sâu trong và ngoài nước.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {teamImages.map((img) => (
              <div
                key={img.src}
                className="group rounded-2xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300"
              >
                <div className="relative aspect-[3/4]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-3 bg-white">
                  <p className="text-xs font-medium text-slate-600 text-center">{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kết quả điều trị */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="mb-10">
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Kết Quả{" "}
              <span className="text-gradient-medical">Điều Trị Thực Tế</span>
            </h2>
            <p className="text-slate-500">
              Hình ảnh từ ca điều trị thực tế — không photoshop, không chỉnh sửa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatmentImages.map((img) => (
              <div
                key={img.src}
                className="group rounded-2xl overflow-hidden border border-sky-100 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300"
              >
                <div className="relative aspect-video">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4 bg-white">
                  <p className="text-sm font-medium text-slate-700 text-center">{img.caption}</p>
                </div>
              </div>
            ))}

            {/* Coming soon card */}
            <div className="rounded-2xl border-2 border-dashed border-sky-200 bg-sky-50/50 flex flex-col items-center justify-center gap-3 aspect-video p-8 text-center">
              <span className="text-4xl">📸</span>
              <p className="text-sm font-semibold text-sky-700">Hình ảnh đang được cập nhật</p>
              <p className="text-xs text-slate-500">Ghé thăm phòng khám để xem album kết quả thực tế</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-hero border-t border-sky-100">
        <div className="container-custom text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Muốn xem kết quả thực tế?
          </h3>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">
            Đến trực tiếp Nha Khoa Tâm An để được tư vấn miễn phí và xem album kết quả điều trị đầy đủ từ khách hàng.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:0912606258"
              className="inline-flex items-center justify-center gap-2 bg-gradient-medical text-white px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/25"
            >
              📞 Gọi Ngay: 0912 606 258
            </a>
            <a
              href="/lien-he"
              className="inline-flex items-center justify-center gap-2 bg-white border border-sky-200 text-sky-700 px-8 py-3.5 rounded-xl font-semibold hover:bg-sky-50 transition-colors"
            >
              📅 Đặt Lịch Online
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

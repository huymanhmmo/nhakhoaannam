import type { Metadata } from "next";
import Image from "next/image";
import { clinicInfo } from "@/lib/data/clinic";
import CTASection from "@/components/home/CTASection";
import { getBreadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới Thiệu | Nha Khoa Tâm An Nam Định",
  description:
    "Tìm hiểu về Phòng Khám Nha Khoa Tâm An tại 233B Trần Nhật Duật, TP Nam Định. Sứ mệnh, giá trị cốt lõi, đội ngũ bác sĩ và cơ sở vật chất hiện đại.",
  alternates: { canonical: "/gioi-thieu" },
};

const doctors = [
  {
    name: "Bác Sĩ Phụ Trách",
    specialty: "Implant Flapless & Phẫu Thuật",
    exp: "10+ năm kinh nghiệm",
    src: "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Bác sĩ phụ trách Nha Khoa Tâm An Nam Định — chuyên gia Implant Flapless Nhật Bản",
  },
  {
    name: "Bác Sĩ Chỉnh Nha",
    specialty: "Niềng Răng & Chỉnh Hàm",
    exp: "8+ năm kinh nghiệm",
    src: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Bác sĩ chỉnh nha Nha Khoa Tâm An đang điều trị niềng răng cho bệnh nhân",
  },
  {
    name: "Đội Ngũ Chuyên Nghiệp",
    specialty: "Răng Sứ, Tẩy Trắng & Tổng Quát",
    exp: "Tốt nghiệp Đại học Y",
    src: "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    alt: "Đội ngũ bác sĩ Nha Khoa Tâm An Nam Định chuyên nghiệp, tận tâm",
  },
];

export default function GioiThieuPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang Chủ", url: absoluteUrl("/") },
    { name: "Giới Thiệu", url: absoluteUrl("/gioi-thieu") },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative pt-28 pb-0 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50">
        {/* Decorative blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-sky-100/60 blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 xl:gap-16 items-center pb-0">

            {/* ── LEFT: Text ─────────────────── */}
            <div className="py-8 lg:py-16">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                Về Chúng Tôi
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.6rem] font-extrabold text-slate-900 leading-[1.12] mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Nha Khoa{" "}
                <span className="text-gradient-medical">Tâm An</span>
                <br />
                <span className="text-slate-700 text-3xl sm:text-4xl lg:text-[2.6rem] font-bold">
                  Uy Tín & Chuyên Nghiệp
                </span>
              </h1>

              <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-lg">
                Hơn <strong className="text-slate-700">10 năm</strong> đồng hành cùng sức khỏe
                răng miệng người dân Nam Định với công nghệ Nhật Bản hiện đại và đội ngũ y bác sĩ
                tốt nghiệp Đại học Y tận tâm.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { value: "10+", label: "Năm kinh nghiệm" },
                  { value: "5.000+", label: "Bệnh nhân tin tưởng" },
                  { value: "8", label: "Chuyên khoa" },
                ].map((s) => (
                  <div key={s.label} className="text-center bg-white/80 backdrop-blur-sm border border-sky-100 rounded-2xl p-4 shadow-sm">
                    <div className="text-2xl font-extrabold text-sky-600 mb-0.5">{s.value}</div>
                    <div className="text-xs text-slate-500 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:0912606258"
                  className="inline-flex items-center gap-2 bg-gradient-medical text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 hover:opacity-90 transition-opacity"
                >
                  📞 Gọi ngay: 0912 606 258
                </a>
                <a
                  href="/lien-he"
                  className="inline-flex items-center gap-2 bg-white border border-sky-200 text-sky-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-sky-50 transition-colors shadow-sm"
                >
                  Đặt lịch khám →
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-3 mt-6">
                {["✅ Miễn phí tư vấn", "✅ X-quang miễn phí", "✅ Bảo hành dài hạn"].map((b) => (
                  <span key={b} className="text-xs text-slate-600 font-medium bg-white border border-slate-100 px-3 py-1.5 rounded-full shadow-sm">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Image mosaic ─────────── */}
            <div className="relative h-[520px] lg:h-[640px] hidden sm:block">

              {/* Main large image — left-center */}
              <div className="absolute top-8 left-0 w-[62%] h-[72%] rounded-3xl overflow-hidden shadow-2xl shadow-sky-900/20 border-4 border-white">
                <Image
                  src="/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg"
                  alt="Đội ngũ bác sĩ Nha Khoa Tâm An Nam Định chuyên nghiệp"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 50vw, 35vw"
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-sky-900/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-white text-sm font-semibold drop-shadow-md">
                    Đội ngũ bác sĩ Nha Khoa Tâm An
                  </span>
                </div>
              </div>

              {/* Top-right: clinic interior */}
              <div className="absolute top-0 right-0 w-[42%] h-[44%] rounded-3xl overflow-hidden shadow-xl shadow-slate-900/15 border-4 border-white">
                <Image
                  src="/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg"
                  alt="Nội thất phòng khám Nha Khoa Tâm An hiện đại"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 30vw, 20vw"
                />
              </div>

              {/* Bottom-right: treatment photo */}
              <div className="absolute bottom-0 right-0 w-[42%] h-[44%] rounded-3xl overflow-hidden shadow-xl shadow-slate-900/15 border-4 border-white">
                <Image
                  src="/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg"
                  alt="Bác sĩ điều trị răng Nha Khoa Tâm An"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 30vw, 20vw"
                />
              </div>

              {/* Floating badge — top left of main image */}
              <div className="absolute top-4 left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3 border border-sky-100 z-10">
                <div className="w-10 h-10 rounded-xl bg-sky-500 flex items-center justify-center shrink-0">
                  <span className="text-white text-lg">🏆</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Top phòng khám</div>
                  <div className="text-[11px] text-slate-500">Nam Định 2024</div>
                </div>
              </div>

              {/* Floating badge — bottom center */}
              <div className="absolute bottom-8 left-[28%] bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3 border border-green-100 z-10">
                <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                  <span className="text-white text-lg">⭐</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">5.0 đánh giá</div>
                  <div className="text-[11px] text-slate-500">Google Reviews</div>
                </div>
              </div>

              {/* Decorative dot grid */}
              <div
                className="absolute -bottom-4 -right-4 w-28 h-28 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #0ea5e9 1.5px, transparent 1.5px)",
                  backgroundSize: "12px 12px",
                }}
              />
            </div>

          </div>
        </div>

        {/* Wave divider */}
        <div className="relative mt-8 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div className="p-8 bg-sky-50 rounded-3xl border border-sky-100">
              <div className="text-4xl mb-4">🎯</div>
              <h2
                className="text-2xl font-bold text-slate-900 mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Sứ Mệnh
              </h2>
              <p className="text-slate-600 leading-relaxed">{clinicInfo.mission}</p>
            </div>
            <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100">
              <div className="text-4xl mb-4">🌟</div>
              <h2
                className="text-2xl font-bold text-slate-900 mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Tầm Nhìn
              </h2>
              <p className="text-slate-600 leading-relaxed">{clinicInfo.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Giá Trị Cốt Lõi
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: "🏥",
                title: "Chất Lượng Quốc Tế",
                desc: "Cam kết dịch vụ đạt chuẩn quốc tế trong từng ca điều trị",
              },
              {
                icon: "❤️",
                title: "Tận Tâm",
                desc: "Lắng nghe và thấu hiểu từng bệnh nhân như người thân",
              },
              {
                icon: "💰",
                title: "Giá Hợp Lý",
                desc: "Bảng giá minh bạch, phù hợp mọi đối tượng bệnh nhân",
              },
              {
                icon: "🔬",
                title: "Công Nghệ Hiện Đại",
                desc: "Không ngừng đầu tư trang thiết bị tiên tiến nhất",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-bold text-slate-900 mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Đội Ngũ Y Bác Sĩ
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Đội ngũ bác sĩ tốt nghiệp Đại học Y, được đào tạo chuyên sâu,
              tham gia các hội nghị răng hàm mặt toàn quốc và quốc tế.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {doctors.map((doc) => (
              <div
                key={doc.name}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={doc.src}
                    alt={doc.alt}
                    fill
                    className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900">{doc.name}</h3>
                  <p className="text-sm text-sky-600 mb-1">{doc.specialty}</p>
                  <p className="text-xs text-slate-500">{doc.exp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            {/* Text */}
            <div>
              <h2
                className="text-3xl font-bold text-slate-900 mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Cơ Sở Vật Chất{" "}
                <span className="text-gradient-medical">Hiện Đại</span>
              </h2>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Phòng khám được thiết kế theo tiêu chuẩn Nhật Bản — không gian thoáng sáng,
                vô trùng tuyệt đối, trang thiết bị nhập khẩu từ Nhật Bản, Mỹ, Đức.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Máy CT 3D Conebeam",
                  "Robot X-Guide (0.1mm)",
                  "Hệ thống CAD/CAM",
                  "Phòng vô trùng chuẩn",
                  "Flapless Implant Nhật",
                  "X-quang kỹ thuật số",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-sky-100 shadow-sm"
                  >
                    <span className="text-sky-500 font-bold text-lg">✓</span>
                    <p className="text-sm font-medium text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md col-span-1 row-span-2">
                <Image
                  src="/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg"
                  alt="Nội thất phòng điều trị Nha Khoa Tâm An Nam Định hiện đại theo tiêu chuẩn Nhật Bản"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="/images/mat-tien-phong-kham-nha-khoa-tam-an-233b-tran-nhat-duat-nam-dinh.jpg"
                  alt="Mặt tiền phòng khám Nha Khoa Tâm An 233B Trần Nhật Duật Nam Định"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg"
                  alt="Phòng khám Nha Khoa Tâm An Nam Định đông khách, uy tín, chuyên nghiệp"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

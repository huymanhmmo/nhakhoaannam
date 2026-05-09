"use client";

import { motion } from "framer-motion";
import { Phone, Calendar, ChevronDown } from "lucide-react";
import Image from "next/image";
import { ButtonLink, ButtonAnchor } from "@/components/ui/button-link";
import { clinicInfo } from "@/lib/data/clinic";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-blue-400/[0.06] blur-3xl" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-300/[0.06] blur-3xl" />
      </div>

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #0284c7 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Medical cross watermark */}
      <div
        className="absolute top-1/4 right-8 lg:right-16 select-none pointer-events-none hidden lg:block font-bold leading-none"
        style={{ fontSize: "200px", color: "rgba(186,230,253,0.35)" }}
      >
        +
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 pb-16">
        <div className="w-full">

          {/* Badge */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-sky-100 border border-sky-200 text-sky-700 rounded-full px-5 py-2 text-sm font-semibold mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            Công nghệ Flapless Implant Nhật Bản
          </motion.div>

          {/* H1 — full-width, 1 line on desktop */}
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-tight mb-8 lg:whitespace-nowrap"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #0284c7 0%, #0ea5e9 45%, #38bdf8 65%, #f59e0b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Phòng khám Răng Hàm Mặt Tâm An
            </span>
            <span className="text-slate-700"> — Nam Định</span>
          </motion.h1>

          {/* 2-col grid */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* Left: subheadline + description + CTAs + trust */}
            <div className="text-center lg:text-left">
              <motion.p
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-xl sm:text-2xl font-semibold text-slate-700 mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Nụ Cười Tỏa Sáng — Cuộc Sống Thay Đổi
              </motion.p>

              <motion.p
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                Phòng khám nha khoa uy tín tại Nam Định — Robot X-Guide chính xác 0.1mm,
                Flapless Implant Nhật Bản, CAD/CAM hiện đại.{" "}
                <strong className="text-slate-700">Tư vấn & chụp X-quang miễn phí.</strong>
              </motion.p>

              {/* CTAs */}
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              >
                <ButtonLink
                  href="/lien-he"
                  className="bg-gradient-medical text-white border-0 shadow-lg shadow-sky-500/25 h-14 px-8 text-base font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90"
                >
                  <Calendar className="w-5 h-5" />
                  Đặt Lịch Miễn Phí
                </ButtonLink>
                <ButtonAnchor
                  href={clinicInfo.phoneHref}
                  variant="outline"
                  className="border-sky-300 bg-white text-sky-700 hover:bg-sky-50 hover:border-sky-400 h-14 px-8 text-base font-semibold inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone className="w-5 h-5" />
                  {clinicInfo.phone}
                </ButtonAnchor>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3 text-sm"
              >
                {[
                  "✓ Miễn phí tư vấn & X-quang",
                  "✓ Bảo hành đến 15 năm",
                  "✓ Công nghệ Nhật Bản",
                  "✓ Bác sĩ tốt nghiệp Đại học Y",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="text-sky-700 font-semibold bg-white/80 border border-sky-200 px-3 py-1.5 rounded-full shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right: 3-photo collage */}
            <motion.div
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="grid grid-cols-2 gap-3 h-[500px]">
                {/* Left column — full height */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-sky-200/50 border border-sky-100">
                  <Image
                    src="/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg"
                    alt="Nội thất phòng khám Nha Khoa Tâm An Nam Định hiện đại, sạch sẽ, thiết bị tiên tiến"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 28vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 via-transparent to-transparent" />
                </div>

                {/* Right column — 2 stacked */}
                <div className="flex flex-col gap-3">
                  <div className="relative flex-1 rounded-2xl overflow-hidden shadow-lg shadow-sky-200/30 border border-sky-100">
                    <Image
                    src="/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg"
                    alt="Bác sĩ Nha Khoa Tâm An thực hiện ca cấy ghép Implant với X-quang Conebeam 3D"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 28vw"
                  />
                  </div>
                  <div className="relative flex-1 rounded-2xl overflow-hidden shadow-lg shadow-sky-200/30 border border-sky-100">
                    <Image
                    src="/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg"
                    alt="Không gian đón tiếp Nha Khoa Tâm An Nam Định đông khách, uy tín"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 28vw"
                  />
                  </div>
                </div>
              </div>

              {/* Floating card — 5.000+ khách hàng */}
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-sky-100 border border-sky-50 p-3 flex items-center gap-3"
              >
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src="/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg"
                    alt="Khách hàng hài lòng sau khi điều trị tại Nha Khoa Tâm An Nam Định"
                    fill
                    className="object-cover object-top"
                    sizes="56px"
                  />
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-slate-800">5.000+ khách hàng</p>
                  <p className="text-xs text-slate-500">hài lòng tại Tâm An</p>
                </div>
              </motion.div>

              {/* Badge — 10+ năm */}
              <motion.div
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="absolute -top-4 -right-4 bg-gradient-medical text-white rounded-2xl shadow-lg shadow-sky-400/30 px-4 py-3 text-center"
              >
                <p className="text-2xl font-black leading-none">10+</p>
                <p className="text-xs font-medium text-sky-100 mt-1">năm kinh nghiệm</p>
              </motion.div>

              {/* Floating Google rating */}
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute top-1/2 -right-5 -translate-y-1/2 bg-white rounded-xl shadow-lg shadow-slate-200/80 border border-slate-100 px-3 py-2 flex items-center gap-2"
              >
                <svg className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-none">5.0 Google</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">200+ đánh giá</p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-1"
      >
        <span className="text-xs font-medium">Kéo xuống</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}

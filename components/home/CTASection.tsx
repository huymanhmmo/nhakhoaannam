"use client";

import { motion } from "framer-motion";
import { Calendar, Phone, MapPin } from "lucide-react";
import { ButtonLink, ButtonAnchor } from "@/components/ui/button-link";
import { clinicInfo } from "@/lib/data/clinic";

export default function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at top, rgba(255,255,255,0.08) 0%, transparent 60%)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Bắt Đầu Hành Trình{" "}
            <span className="text-sky-200">Nụ Cười Đẹp</span>
            {" "}Ngay Hôm Nay
          </h2>
          <p className="text-slate-300 mb-10 text-lg">
            Đặt lịch tư vấn miễn phí và chụp X-quang miễn phí.
            Bác sĩ sẽ lên phác đồ điều trị phù hợp nhất cho bạn.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <ButtonLink
              href="/lien-he"
              className="bg-white text-sky-700 border-0 shadow-xl h-14 px-8 text-base font-semibold inline-flex items-center justify-center gap-2 hover:bg-sky-50"
            >
              <Calendar className="w-5 h-5" />
              Đặt Lịch Ngay - Miễn Phí
            </ButtonLink>
            <ButtonAnchor
              href={clinicInfo.phoneHref}
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 h-14 px-8 text-base inline-flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Phone className="w-5 h-5" />
              {clinicInfo.phone}
            </ButtonAnchor>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-200" />
              <span>{clinicInfo.address}</span>
            </div>
            <div className="flex flex-col gap-1 text-center sm:text-left">
              {clinicInfo.workingHours.map((wh) => (
                <span key={wh.day}>
                  <strong className="text-slate-200">{wh.day}:</strong> {wh.time}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

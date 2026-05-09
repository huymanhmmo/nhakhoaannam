"use client";

import { motion } from "framer-motion";
import { Zap, Gift, BadgePercent, GraduationCap } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

const iconMap: Record<string, React.ElementType> = { Zap, Gift, BadgePercent, GraduationCap };

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
              Tại Sao Chọn Tâm An?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Cam Kết Chất Lượng{" "}
              <span className="text-gradient-teal">Quốc Tế</span>
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Tại Nha Khoa Tâm An, mỗi bệnh nhân đều được đồng hành bằng cả y đức và trái tim.
              Chúng tôi cam kết mang đến trải nghiệm điều trị an toàn, hiệu quả và thoải mái nhất.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {clinicInfo.whyChooseUs.map((item, i) => {
                const Icon = iconMap[item.icon] || Zap;
                return (
                  <motion.div
                    key={item.title}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-sky-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: image placeholder */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto bg-gradient-teal rounded-3xl flex items-center justify-center shadow-2xl shadow-sky-500/20">
              <div className="text-center text-white p-8">
                <div className="text-7xl mb-6">🦷</div>
                <p className="font-bold text-xl mb-2">Nha Khoa Tâm An</p>
                <p className="text-sky-200 text-sm">233B Trần Nhật Duật, Nam Định</p>
                <div className="mt-6 flex justify-center gap-6 text-center">
                  <div>
                    <p className="text-3xl font-bold">5K+</p>
                    <p className="text-xs text-sky-200">Khách hàng</p>
                  </div>
                  <div className="border-l border-white/30" />
                  <div>
                    <p className="text-3xl font-bold">10+</p>
                    <p className="text-xs text-sky-200">Năm kinh nghiệm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">⭐</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">5.0/5.0</p>
                <p className="text-xs text-slate-500">Google Rating</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-xl">✅</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">Miễn phí tư vấn</p>
                <p className="text-xs text-slate-500">& Chụp X-quang</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

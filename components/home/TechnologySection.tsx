"use client";

import { motion } from "framer-motion";
import { Zap, Scan, Bot, Cpu } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

const iconMap: Record<string, React.ElementType> = { Zap, Scan, Bot, Cpu };

export default function TechnologySection() {
  return (
    <section className="section-padding bg-slate-900 text-white overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-sky-400 uppercase tracking-wider mb-3">
            Công Nghệ Hiện Đại
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Trang Bị Công Nghệ{" "}
            <span className="text-gradient-teal">Nhật Bản & Mỹ</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Đầu tư thiết bị hiện đại nhất để mang lại kết quả điều trị tốt nhất,
            an toàn nhất cho mỗi bệnh nhân.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicInfo.technologies.map((tech, i) => {
            const Icon = iconMap[tech.icon] || Zap;
            return (
              <motion.div
                key={tech.name}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 rounded-2xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-sky-500/20 group-hover:bg-sky-500/40 flex items-center justify-center mb-5 transition-colors">
                  <Icon className="w-7 h-7 text-sky-400" />
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{tech.name}</h3>
                <p className="text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed transition-colors">
                  {tech.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Highlight */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-gradient-medical rounded-3xl text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Phục Hồi 90–95% Chức Năng Nhai
          </h3>
          <p className="text-sky-100 max-w-xl mx-auto">
            Với công nghệ Flapless Implant từ Nhật Bản và Robot X-Guide định vị chính xác 0.1mm,
            Nha Khoa Tâm An mang lại kết quả điều trị vượt trội so với phương pháp truyền thống.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, Sparkles, Shield, Smile, GitBranch, Star, Diamond, Heart } from "lucide-react";
import { services } from "@/lib/data/services";

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  Sparkles,
  Shield,
  Smile,
  GitBranch,
  Star,
  Diamond,
  Heart,
};

export default function ServicesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Dịch Vụ Của Chúng Tôi
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            8 Dịch Vụ Nha Khoa{" "}
            <span className="text-gradient-teal">Toàn Diện</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Từ nha khoa tổng quát đến implant, niềng răng, răng sứ thẩm mỹ — tất cả trong một phòng khám
            với công nghệ hiện đại nhất.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <motion.div
                key={service.id}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  href={`/dich-vu/${service.slug}`}
                  className="group flex flex-col h-full bg-white rounded-2xl border border-slate-100 p-6 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center mb-4 group-hover:bg-sky-600 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 flex-1 leading-relaxed">
                    {service.shortDesc}
                  </p>
                  {service.priceFrom && (
                    <p className="mt-3 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      Từ {service.priceFrom}
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-sky-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Xem chi tiết <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/dich-vu"
            className="inline-flex items-center gap-2 text-sky-600 font-semibold hover:underline"
          >
            Xem tất cả dịch vụ <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

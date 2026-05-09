"use client";

import { motion } from "framer-motion";
import { Users, Award, Sparkles, Heart } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

const iconMap: Record<string, React.ElementType> = { Users, Award, Sparkles, Heart };

export default function StatsSection() {
  return (
    <section className="py-12 bg-gradient-medical">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {clinicInfo.stats.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Heart;
            return (
              <motion.div
                key={stat.label}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center text-white"
              >
                <Icon className="w-8 h-8 mx-auto mb-3 opacity-80" />
                <p className="text-3xl sm:text-4xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-sky-100 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

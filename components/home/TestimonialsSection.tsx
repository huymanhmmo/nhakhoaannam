"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { testimonials } from "@/lib/data/testimonials";

const TOTAL = testimonials.length;

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const advance = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) => (prev + dir + TOTAL) % TOTAL);
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => advance(1), 4500);
    return () => clearInterval(timer);
  }, [advance]);

  const visible = [0, 1, 2].map((offset) => testimonials[(current + offset) % TOTAL]);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-sky-600 uppercase tracking-wider mb-3">
            Khách Hàng Nói Gì
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Hơn{" "}
            <span className="text-gradient-medical">5.000 Khách Hàng</span>
            <br />
            Tin Tưởng Chúng Tôi
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visible.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:shadow-sky-500/10 transition-shadow"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <Quote className="absolute -top-1 -left-1 w-6 h-6 text-sky-200" />
                    <p className="text-slate-600 text-sm leading-relaxed pl-4 italic">
                      &ldquo;{t.content}&rdquo;
                    </p>
                  </div>

                  {/* Author */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-gradient-medical flex items-center justify-center text-white font-bold text-sm">
                      {t.avatar ? (
                        <Image
                          src={t.avatar}
                          alt={`Khách hàng ${t.name} tại Nha Khoa Tâm An Nam Định`}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        t.name.split(" ").slice(-1)[0][0]
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                    <span className="ml-auto text-xs bg-sky-50 text-sky-700 px-2 py-1 rounded-full">
                      {t.service}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => advance(-1)}
            className="w-9 h-9 rounded-full border border-slate-200 hover:border-sky-300 hover:bg-sky-50 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-all"
            aria-label="Trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-sky-500 w-5"
                    : "bg-slate-300 hover:bg-slate-400 w-2"
                }`}
                aria-label={`Chuyển đến đánh giá ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => advance(1)}
            className="w-9 h-9 rounded-full border border-slate-200 hover:border-sky-300 hover:bg-sky-50 flex items-center justify-center text-slate-500 hover:text-sky-600 transition-all"
            aria-label="Sau"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

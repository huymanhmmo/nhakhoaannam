import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ClinicPhotosSection from "@/components/home/ClinicPhotosSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TechnologySection from "@/components/home/TechnologySection";
import BlogPreviewSection from "@/components/home/BlogPreviewSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Nha Khoa Tâm An Nam Định | Implant & Niềng Răng",
  description:
    "Nha Khoa Tâm An Nam Định — Flapless Implant Nhật Bản, Robot X-Guide 0.1mm. Implant, Niềng răng, Răng sứ thẩm mỹ. Tư vấn & X-quang miễn phí. Gọi: 0912 606 258.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ClinicPhotosSection />
      <ServicesSection />
      <WhyChooseUs />
      <TechnologySection />
      <BlogPreviewSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}

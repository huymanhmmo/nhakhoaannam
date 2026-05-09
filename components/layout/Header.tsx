"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { clinicInfo } from "@/lib/data/clinic";

const navItems = [
  { label: "Giới Thiệu", href: "/gioi-thieu" },
  {
    label: "Dịch Vụ",
    href: "/dich-vu",
    children: [
      { label: "Nha Khoa Tổng Quát", href: "/dich-vu/nha-khoa-tong-quat" },
      { label: "Trồng Răng Implant", href: "/dich-vu/trong-rang-implant" },
      { label: "Nhổ Răng Khôn", href: "/dich-vu/nho-rang-khon" },
      { label: "Chỉnh Nha Niềng Răng", href: "/dich-vu/chinh-nha-nieng-rang" },
      { label: "Răng Sứ Thẩm Mỹ", href: "/dich-vu/rang-su-tham-my" },
      { label: "Tẩy Trắng Răng", href: "/dich-vu/tay-trang-rang" },
      { label: "Điều Trị Nha Chu", href: "/dich-vu/dieu-tri-nha-chu" },
      { label: "Điều Trị Cười Hở Lợi", href: "/dich-vu/dieu-tri-cuoi-ho-loi" },
    ],
  },
  { label: "Bảng Giá", href: "/bang-gia" },
  { label: "Kiến Thức Nha Khoa", href: "/kien-thuc-nha-khoa" },
  { label: "Khách Hàng Nói Gì", href: "/khach-hang-noi-gi" },
  { label: "Hình Ảnh", href: "/hinh-anh" },
  { label: "Liên Hệ", href: "/lien-he" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md shadow-sky-100/80 border-b border-sky-100 py-2"
          : "bg-white/85 backdrop-blur-md border-b border-sky-100/50 py-3"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo.png"
              alt="Nha Khoa Tâm An Nam Định"
              width={160}
              height={64}
              className="h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 hover:text-sky-700 hover:bg-sky-50"
                >
                  {item.label}
                  {item.children && <span className="ml-1 opacity-50">▾</span>}
                </Link>

                {item.children && openDropdown === item.href && (
                  <div className="absolute top-full left-0 pt-2 w-56 z-50">
                    <div className="bg-white rounded-2xl shadow-xl border border-sky-100 overflow-hidden py-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={clinicInfo.phoneHref}
              className="flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {clinicInfo.phone}
            </a>
            <ButtonLink
              href="/lien-he"
              size="sm"
              className="bg-gradient-medical text-white border-0 shadow-md shadow-sky-500/25 hover:opacity-90 inline-flex items-center justify-center"
            >
              Đặt Lịch Miễn Phí
            </ButtonLink>
          </div>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              className="lg:hidden"
              render={
                <button
                  className="p-2 rounded-lg text-slate-600 hover:bg-sky-50 transition-colors"
                  aria-label="Mở menu"
                />
              }
            >
              <Menu className="w-6 h-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 pt-0">
              <div className="flex items-center justify-between py-4 border-b border-sky-100">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/logo.png"
                    alt="Nha Khoa Tâm An Nam Định"
                    width={130}
                    height={52}
                    className="h-10 w-auto object-contain"
                  />
                </Link>
              </div>

              <nav className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <div key={item.href}>
                    <SheetClose
                      render={
                        <Link
                          href={item.href}
                          className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700 transition-colors"
                        />
                      }
                    >
                      {item.label}
                    </SheetClose>
                    {item.children && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.children.map((child) => (
                          <SheetClose
                            key={child.href}
                            render={
                              <Link
                                href={child.href}
                                className="block px-3 py-2 rounded-lg text-xs text-slate-500 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                              />
                            }
                          >
                            {child.label}
                          </SheetClose>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="mt-6 space-y-3 border-t border-sky-100 pt-6">
                <a
                  href={clinicInfo.phoneHref}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-sky-50 text-sky-700 font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  {clinicInfo.phone}
                </a>
                <ButtonLink
                  href="/lien-he"
                  className="w-full bg-gradient-medical text-white border-0 flex items-center justify-center"
                >
                  Đặt Lịch Miễn Phí
                </ButtonLink>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

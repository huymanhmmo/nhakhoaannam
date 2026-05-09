import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

const serviceLinks = [
  { label: "Nha Khoa Tổng Quát", href: "/dich-vu/nha-khoa-tong-quat" },
  { label: "Trồng Răng Implant", href: "/dich-vu/trong-rang-implant" },
  { label: "Niềng Răng Chỉnh Nha", href: "/dich-vu/chinh-nha-nieng-rang" },
  { label: "Răng Sứ Thẩm Mỹ", href: "/dich-vu/rang-su-tham-my" },
  { label: "Tẩy Trắng Răng", href: "/dich-vu/tay-trang-rang" },
  { label: "Nhổ Răng Khôn", href: "/dich-vu/nho-rang-khon" },
  { label: "Điều Trị Nha Chu", href: "/dich-vu/dieu-tri-nha-chu" },
  { label: "Điều Trị Cười Hở Lợi", href: "/dich-vu/dieu-tri-cuoi-ho-loi" },
];

const quickLinks = [
  { label: "Giới Thiệu", href: "/gioi-thieu" },
  { label: "Bảng Giá", href: "/bang-gia" },
  { label: "Kiến Thức Nha Khoa", href: "/kien-thuc-nha-khoa" },
  { label: "Khách Hàng Nói Gì", href: "/khach-hang-noi-gi" },
  { label: "Hình Ảnh Thực Tế", href: "/hinh-anh" },
  { label: "Liên Hệ", href: "/lien-he" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">

          {/* Brand — 2 cols */}
          <div className="md:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex mb-4">
              <Image
                src="/logo.png"
                alt="Nha Khoa Tâm An Nam Định"
                width={150}
                height={60}
                className="h-14 w-auto object-contain rounded-2xl"
                unoptimized
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-5">
              {clinicInfo.mission}
            </p>
            <div className="flex gap-3">
              <a
                href={clinicInfo.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Zalo
              </a>
              <a
                href={clinicInfo.phoneHref}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Gọi Ngay
              </a>
            </div>
          </div>

          {/* Dịch Vụ + Liên Kết Nhanh — 3 cols, sub 2-col grid */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-x-4 gap-y-8">
            {/* Services */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Dịch Vụ
              </h3>
              <ul className="space-y-2">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Liên Kết Nhanh
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-sky-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact — 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Liên Hệ
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-400">{clinicInfo.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <a href={clinicInfo.phoneHref} className="text-sm text-slate-400 hover:text-sky-400 transition-colors">
                  {clinicInfo.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="text-sm text-slate-400 hover:text-sky-400 transition-colors break-all">
                  {clinicInfo.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  {clinicInfo.workingHours.map((wh) => (
                    <p key={wh.day} className="text-sm text-slate-400">
                      <span className="text-slate-300">{wh.day}:</span> {wh.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Google Maps — 4 cols */}
          <div className="md:col-span-2 lg:col-span-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Bản Đồ
            </h3>
            <div className="rounded-2xl overflow-hidden border border-slate-700 h-[220px] lg:h-[260px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1318!2d106.183!3d20.4379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135e72492a4d0af%3A0x27dda58bae00c994!2zUGjDsm5nIGtow6FtIFLEg25nIEjDoG0gTeG6t3QgVMOibSBBbiAtIE5hbSDEkOG7i25o!5e0!3m2!1svi!2svn!4v1746660000000!5m2!1svi!2svn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ Nha Khoa Tâm An Nam Định"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} {clinicInfo.name}. Bảo lưu mọi quyền.
          </p>
          <div className="flex gap-4 text-xs text-slate-500">
            <Link href="/gioi-thieu" className="hover:text-sky-400 transition-colors">
              Về Chúng Tôi
            </Link>
            <Link href="/lien-he" className="hover:text-sky-400 transition-colors">
              Liên Hệ
            </Link>
            <Link href="/sitemap.xml" className="hover:text-sky-400 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

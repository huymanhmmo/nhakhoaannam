import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";
import BookingForm from "@/components/shared/BookingForm";

export const metadata: Metadata = {
  title: "Liên Hệ & Đặt Lịch Khám | Nha Khoa Tâm An Nam Định",
  description:
    "Đặt lịch khám nha khoa miễn phí tại Tâm An. 233B Trần Nhật Duật, TP Nam Định. Hotline: 0912 606 258. Tư vấn qua Zalo.",
  alternates: { canonical: "/lien-he" },
};

export default function LienHePage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            Liên Hệ &{" "}
            <span className="text-gradient-medical">Đặt Lịch Khám</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            Tư vấn và chụp X-quang miễn phí. Liên hệ với chúng tôi ngay hôm nay!
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                  Thông Tin Liên Hệ
                </h2>
                <div className="space-y-5">
                  <div className="flex gap-4 p-4 bg-sky-50 rounded-xl border border-sky-100">
                    <MapPin className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Địa Chỉ</p>
                      <p className="text-slate-600 text-sm">{clinicInfo.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-sky-50 rounded-xl border border-sky-100">
                    <Phone className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Điện Thoại</p>
                      <a href={clinicInfo.phoneHref} className="text-sky-600 font-bold text-lg hover:underline">
                        {clinicInfo.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-sky-50 rounded-xl border border-sky-100">
                    <Mail className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-1">Email</p>
                      <a href={`mailto:${clinicInfo.email}`} className="text-slate-600 text-sm hover:text-sky-600 transition-colors">
                        {clinicInfo.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 bg-sky-50 rounded-xl border border-sky-100">
                    <Clock className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900 text-sm mb-2">Giờ Làm Việc</p>
                      <div className="space-y-1">
                        {clinicInfo.workingHours.map((wh) => (
                          <p key={wh.day} className="text-sm text-slate-600">
                            <span className="font-medium">{wh.day}:</span> {wh.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zalo button */}
              <a
                href={clinicInfo.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-colors"
              >
                <span className="text-xl">💬</span>
                Chat Zalo Ngay
              </a>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-video">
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

            {/* Booking form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-slate-900 mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Đặt Lịch Khám Miễn Phí
              </h2>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const photos = [
  {
    src: "/images/mat-tien-phong-kham-nha-khoa-tam-an-233b-tran-nhat-duat-nam-dinh.jpg",
    alt: "Mặt tiền phòng khám Nha Khoa Tâm An 233B Trần Nhật Duật Nam Định",
    caption: "Mặt Tiền Phòng Khám",
  },
  {
    src: "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    alt: "Nội thất phòng khám Nha Khoa Tâm An hiện đại, vô trùng theo tiêu chuẩn Nhật Bản",
    caption: "Phòng Điều Trị Hiện Đại",
  },
  {
    src: "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    alt: "Đội ngũ bác sĩ Nha Khoa Tâm An Nam Định chuyên nghiệp, tốt nghiệp Đại học Y",
    caption: "Đội Ngũ Chuyên Nghiệp",
  },
  {
    src: "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg",
    alt: "Bác sĩ Nha Khoa Tâm An thực hiện ca cấy ghép Implant với X-quang Conebeam 3D",
    caption: "Ca Implant Thực Tế",
  },
  {
    src: "/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg",
    alt: "Phòng khám Nha Khoa Tâm An Nam Định đông khách, uy tín, được tin tưởng",
    caption: "Không Gian Đón Tiếp",
  },
];

export default function ClinicPhotosSection() {
  return (
    <section className="py-10 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="w-1 h-5 rounded-full bg-gradient-medical" />
            <span className="text-sm font-semibold text-sky-600 uppercase tracking-wider">
              Hình Ảnh Thực Tế
            </span>
          </div>
          <Link
            href="/hinh-anh"
            className="flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700 transition-colors"
          >
            Xem tất cả <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {photos.map((photo) => (
            <Link
              key={photo.src}
              href="/hinh-anh"
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              {/* Gradient overlay + caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-2 left-0 right-0 text-center text-white text-xs font-semibold px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow">
                {photo.caption}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên (ít nhất 2 ký tự)"),
  phone: z
    .string()
    .regex(/^(0[3-9]\d{8})$/, "Số điện thoại không hợp lệ (VD: 0912606258)"),
  service: z.string().min(1, "Vui lòng chọn dịch vụ"),
  date: z.string().optional(),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const services = [
  "Nha Khoa Tổng Quát",
  "Trồng Răng Implant",
  "Nhổ Răng Khôn",
  "Chỉnh Nha Niềng Răng",
  "Răng Sứ Thẩm Mỹ",
  "Tẩy Trắng Răng",
  "Điều Trị Nha Chu",
  "Điều Trị Cười Hở Lợi",
  "Tư Vấn Chung",
];

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      const res = await fetch("/api/dat-lich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Lỗi gửi form");
      toast.success("Đặt lịch thành công! Chúng tôi sẽ liên hệ xác nhận sớm nhất.", {
        description: `Cảm ơn ${data.name}. Hotline: 0912 606 258`,
        duration: 6000,
      });
      reset();
    } catch {
      toast.error("Có lỗi xảy ra. Vui lòng gọi trực tiếp: 0912 606 258");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl border border-slate-200 p-8 space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Họ và Tên <span className="text-red-500">*</span>
          </label>
          <input
            {...register("name")}
            type="text"
            placeholder="Nguyễn Văn A"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Số Điện Thoại <span className="text-red-500">*</span>
          </label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="0912 606 258"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
      </div>

      {/* Service */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Dịch Vụ Cần Tư Vấn <span className="text-red-500">*</span>
        </label>
        <select
          {...register("service")}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
        >
          <option value="">-- Chọn dịch vụ --</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
      </div>

      {/* Date */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Ngày Mong Muốn (Không bắt buộc)
        </label>
        <input
          {...register("date")}
          type="date"
          min={new Date().toISOString().split("T")[0]}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
        />
      </div>

      {/* Note */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Ghi Chú (Không bắt buộc)
        </label>
        <textarea
          {...register("note")}
          placeholder="Mô tả triệu chứng hoặc yêu cầu đặc biệt..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-12 bg-gradient-medical text-white border-0 font-semibold text-base hover:opacity-90"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
        ) : (
          <Send className="w-5 h-5 mr-2" />
        )}
        {loading ? "Đang gửi..." : "Gửi Đặt Lịch Miễn Phí"}
      </Button>

      <p className="text-xs text-slate-400 text-center">
        Hoặc gọi trực tiếp: <a href="tel:0912606258" className="text-sky-600 font-semibold hover:underline">0912 606 258</a>
      </p>
    </form>
  );
}

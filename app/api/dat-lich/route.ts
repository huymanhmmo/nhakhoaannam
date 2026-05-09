import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

interface BookingData {
  name: string;
  phone: string;
  service: string;
  date?: string;
  note?: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: BookingData = await request.json();

    // Basic validation
    if (!data.name || !data.phone || !data.service) {
      return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
    }

    const booking = {
      ...data,
      createdAt: new Date().toISOString(),
      id: `BK-${Date.now()}`,
    };

    // Save to local file as fallback
    try {
      const dir = join(process.cwd(), "data", "bookings");
      await mkdir(dir, { recursive: true });
      const filename = join(dir, `${booking.id}.json`);
      await writeFile(filename, JSON.stringify(booking, null, 2));
    } catch (fileError) {
      console.error("File save error:", fileError);
    }

    // Zalo OA Webhook notification
    const zaloWebhookUrl = process.env.ZALO_WEBHOOK_URL;
    if (zaloWebhookUrl) {
      try {
        await fetch(zaloWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `🦷 *ĐẶT LỊCH MỚI — Nha Khoa Tâm An*\n\n👤 Tên: ${data.name}\n📞 SĐT: ${data.phone}\n🔧 Dịch vụ: ${data.service}\n📅 Ngày mong muốn: ${data.date || "Chưa xác định"}\n📝 Ghi chú: ${data.note || "Không có"}\n🔖 Mã: ${booking.id}`,
          }),
        });
      } catch (webhookError) {
        console.error("Zalo webhook error:", webhookError);
      }
    }

    return NextResponse.json({ success: true, bookingId: booking.id });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Lỗi xử lý đặt lịch" }, { status: 500 });
  }
}

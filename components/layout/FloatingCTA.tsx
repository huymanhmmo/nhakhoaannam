"use client";

import { Phone, MessageCircle } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

export default function FloatingCTA() {
  return (
    <>
      {/* Desktop: side buttons */}
      <div className="hidden md:flex fixed right-5 bottom-8 z-40 flex-col gap-3">
        <a
          href={clinicInfo.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          title="Chat Zalo"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-xs transition-all duration-300">
            Chat Zalo
          </span>
        </a>
        <a
          href={clinicInfo.phoneHref}
          className="group flex items-center gap-3 bg-sky-600 hover:bg-sky-700 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          title="Gọi ngay"
        >
          <Phone className="w-5 h-5 animate-pulse" />
          <span className="text-sm font-medium whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-xs transition-all duration-300">
            {clinicInfo.phone}
          </span>
        </a>
      </div>

      {/* Mobile: bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex border-t border-slate-100 bg-white shadow-[0_-2px_12px_rgba(0,0,0,0.06)]">
        <a
          href={clinicInfo.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center gap-1 py-3 bg-blue-500 hover:bg-blue-600 text-white transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs font-semibold">Zalo</span>
        </a>
        <a
          href={clinicInfo.phoneHref}
          className="flex-1 flex flex-col items-center gap-1 py-3 bg-sky-600 hover:bg-sky-700 text-white transition-colors"
        >
          <Phone className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-semibold">{clinicInfo.phone}</span>
        </a>
      </div>
    </>
  );
}

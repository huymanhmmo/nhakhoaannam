"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <List className="w-4 h-4 text-sky-600" />
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
          Mục Lục
        </h3>
      </div>
      <ol className="space-y-1.5">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? "1rem" : "0" }}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block text-sm py-1 px-3 rounded-lg transition-all duration-200 leading-snug ${
                active === h.id
                  ? "bg-sky-600 text-white font-semibold"
                  : "text-slate-600 hover:text-sky-700 hover:bg-sky-100"
              } ${h.level === 3 ? "text-xs" : ""}`}
            >
              {h.level === 2 && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-current mr-2 opacity-60 align-middle mb-0.5" />
              )}
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

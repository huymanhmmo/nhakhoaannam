"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { PriceCategory } from "@/lib/data/pricing";

interface Props {
  data: PriceCategory[];
}

export default function PricingTabs({ data }: Props) {
  return (
    <Tabs defaultValue={data[0].id} className="w-full">
      <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent mb-8 justify-start">
        {data.map((cat) => (
          <TabsTrigger
            key={cat.id}
            value={cat.id}
            className="rounded-full border border-slate-200 data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:border-sky-600 text-sm"
          >
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {data.map((cat) => (
        <TabsContent key={cat.id} value={cat.id}>
          <div className="space-y-8">
            {cat.groups.map((group) => (
              <div key={group.title}>
                <h3 className="font-bold text-slate-900 text-slate-900 text-lg mb-4 pb-2 border-b border-slate-100 border-slate-100">
                  {group.title}
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-100 border-slate-100">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 bg-sky-50/50">
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 text-slate-700 w-1/2">
                          Dịch Vụ
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 text-slate-700 hidden sm:table-cell">
                          Xuất Xứ
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 text-slate-700 hidden md:table-cell">
                          Bảo Hành
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 text-slate-700">
                          Đơn Vị
                        </th>
                        <th className="text-right py-3 px-4 font-semibold text-sky-700 text-sky-700">
                          Giá
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 divide-slate-100">
                      {group.items.map((item, i) => (
                        <tr
                          key={i}
                          className="bg-white hover:bg-sky-50/50 transition-colors"
                        >
                          <td className="py-3 px-4">
                            <p className="font-medium text-slate-800 text-slate-700">{item.name}</p>
                            {item.note && (
                              <Badge variant="secondary" className="mt-1 text-xs bg-amber-100 text-amber-700 text-amber-700">
                                {item.note}
                              </Badge>
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-500 text-slate-500 hidden sm:table-cell">
                            {item.origin || "—"}
                          </td>
                          <td className="py-3 px-4 text-slate-500 text-slate-500 hidden md:table-cell">
                            {item.warranty || "—"}
                          </td>
                          <td className="py-3 px-4 text-slate-500 text-slate-500">
                            {item.unit}
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-sky-700 text-sky-700 whitespace-nowrap">
                            {item.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

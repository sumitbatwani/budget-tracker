"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useExpensesStore } from "@/store/useExpensesStore";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";

export default function CategoryChart({ range }) {
  const expenses = useExpensesStore((s) => s.expenses);
  const categories = useCategoryStore((s) => s.categories);

  const filterByRange = (items: any[]) => {
    if (!range.from || !range.to) return items;
    return items.filter((i) => {
      const d = new Date(i.date);
      return d >= range.from! && d <= range.to!;
    });
  };

  const filtered = filterByRange(expenses);

  const byCategory = filtered.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(byCategory).map(([cat, value]) => ({
    name: cat,
    value,
  }));

  return (
    <Card className="rounded-xl p-6 shadow-sm">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>

      <CardContent className="flex justify-center">
      <div className="h-[300px]">
        <PieChart width={350} height={300}>
          <Pie data={data} dataKey="value" cx={170} cy={150} outerRadius={110}>
            {data.map((d, idx) => {
              const color =
                categories.find((c) => c.name === d.name)?.color ||
                "#6b7280"; // fallback gray

              return <Cell key={idx} fill={color} />;
            })}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
        </div>
      </CardContent>
    </Card>
  );
}

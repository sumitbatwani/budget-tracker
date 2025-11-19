"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpensesStore } from "@/store/useExpensesStore";
import { Cell, Legend, Pie, PieChart, Tooltip } from "recharts";

const COLORS = ["#0ea5e9", "#22c55e", "#f97316", "#a855f7", "#ef4444", "#14b8a6"];

export default function SpendingByCategoryChart() {
  const expenses = useExpensesStore((s) => s.expenses);

  const data = Object.values(
    expenses.reduce((acc, e) => {
      acc[e.category] = acc[e.category] || { name: e.category, value: 0 };
      acc[e.category].value += e.amount;
      return acc;
    }, {} as any)
  );

  if (data.length === 0)
    return <p className="text-muted-foreground">No data available.</p>;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
      <div className="h-[300px]">
        <PieChart width={350} height={300}>
          <Pie
            data={data}
            cx={170}
            cy={150}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
        </div>
      </CardContent>
    </Card>
  );
}

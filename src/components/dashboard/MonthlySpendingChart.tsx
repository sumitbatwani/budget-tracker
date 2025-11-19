"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpensesStore } from "@/store/useExpensesStore";
import dayjs from "dayjs";
import { Bar, BarChart, Legend, Tooltip, XAxis, YAxis } from "recharts";

export default function MonthlySpendingChart() {
  const expenses = useExpensesStore((s) => s.expenses);

  const grouped = expenses.reduce((acc, e) => {
    const month = dayjs(e.date).format("MMM YYYY");
    acc[month] = (acc[month] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(grouped).map(([month, total]) => ({
    month,
    total,
  }));

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Monthly Spending</CardTitle>
      </CardHeader>

      <CardContent>
        <BarChart width={500} height={300} data={data}>
          <XAxis dataKey="month" />
          A
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" />
        </BarChart>
      </CardContent>
    </Card>
  );
}

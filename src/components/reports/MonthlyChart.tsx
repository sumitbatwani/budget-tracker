"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpensesStore } from "@/store/useExpensesStore";
import { useIncomeStore } from "@/store/useIncomeStore";
import dayjs from "dayjs";
import { Bar, BarChart, Legend, Tooltip, XAxis, YAxis } from "recharts";

export default function MonthlyChart({ range }) {
  const expenses = useExpensesStore((s) => s.expenses);
  const incomes = useIncomeStore((s) => s.incomes);

  const filterByRange = (items) => {
    if (!range.from || !range.to) return items;
    return items.filter((i) => {
      const d = new Date(i.date);
      return d >= range.from && d <= range.to;
    });
  };

  const filteredExpenses = filterByRange(expenses);
  const filteredIncome = filterByRange(incomes);

  const byMonth = {};

  filteredIncome.forEach((i) => {
    const m = dayjs(i.date).format("MMM YYYY");
    byMonth[m] = byMonth[m] || { month: m, income: 0, expense: 0 };
    byMonth[m].income += i.amount;
  });

  filteredExpenses.forEach((e) => {
    const m = dayjs(e.date).format("MMM YYYY");
    byMonth[m] = byMonth[m] || { month: m, income: 0, expense: 0 };
    byMonth[m].expense += e.amount;
  });

  const data = Object.values(byMonth);

  return (
    <Card className="rounded-xl p-6 shadow-sm">
      <CardHeader><CardTitle>Income vs Expense (Monthly)</CardTitle></CardHeader>
      <CardContent>
        <BarChart width={500} height={300} data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="income" fill="#22c55e" />
          <Bar dataKey="expense" fill="#ef4444" />
        </BarChart>
      </CardContent>
    </Card>
  );
}

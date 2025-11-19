"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpensesStore } from "@/store/useExpensesStore";
import { useIncomeStore } from "@/store/useIncomeStore";

export default function SummaryCards() {
  const expenses = useExpensesStore((s) => s.expenses);
  const incomes = useIncomeStore((s) => s.incomes);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const balance = totalIncome - totalExpenses;

  const byCategory: Record<string, number> = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  const topCategory =
    Object.keys(byCategory).length > 0
      ? Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0][0]
      : "N/A";

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
  <Card>
    <CardHeader>
      <CardTitle>Total Income</CardTitle>
    </CardHeader>
    <CardContent className="text-2xl font-bold">₹{totalIncome}</CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle>Total Expenses</CardTitle>
    </CardHeader>
    <CardContent className="text-2xl font-bold">₹{totalExpenses}</CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle>Balance</CardTitle>
    </CardHeader>
    <CardContent className="text-2xl font-bold">
      ₹{balance}
    </CardContent>
  </Card>

  <Card>
    <CardHeader>
      <CardTitle>Top Category</CardTitle>
    </CardHeader>
    <CardContent className="text-2xl font-bold">{topCategory}</CardContent>
  </Card>
</div>

  );
}

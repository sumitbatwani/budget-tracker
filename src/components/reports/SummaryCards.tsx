"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpensesStore } from "@/store/useExpensesStore";
import { useIncomeStore } from "@/store/useIncomeStore";

export default function SummaryCards({ range }) {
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

  const totalExpenses = filteredExpenses.reduce((a, b) => a + b.amount, 0);
  const totalIncome = filteredIncome.reduce((a, b) => a + b.amount, 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader><CardTitle>Total Income</CardTitle></CardHeader>
        <CardContent className="text-2xl font-bold">₹{totalIncome}</CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Total Expenses</CardTitle></CardHeader>
        <CardContent className="text-2xl font-bold">₹{totalExpenses}</CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Balance</CardTitle></CardHeader>
        <CardContent className="text-2xl font-bold">₹{balance}</CardContent>
      </Card>
    </div>
  );
}

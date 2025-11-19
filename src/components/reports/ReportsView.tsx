"use client";

import { Button } from "@/components/ui/button";
import { exportToCSV } from "@/lib/export-csv";
import { useExpensesStore } from "@/store/useExpensesStore";
import { useIncomeStore } from "@/store/useIncomeStore";
import { useState } from "react";
import CategoryChart from "./CategoryChart";
import DateRangePicker from "./DateRangePicker";
import MonthlyChart from "./MonthlyChart";
import SummaryCards from "./SummaryCards";

export default function ReportsView() {
  const [range, setRange] = useState({
    from: null as Date | null,
    to: null as Date | null,
  });

  const expenses = useExpensesStore((s) => s.expenses);
  const incomes = useIncomeStore((s) => s.incomes);

  // Helper to filter by date range
  const applyDateRange = (items: any[]) => {
    if (!range.from || !range.to) return items;
    return items.filter((i) => {
      const d = new Date(i.date);
      return d >= range.from! && d <= range.to!;
    });
  };

  const filteredExpenses = applyDateRange(expenses);
  const filteredIncomes = applyDateRange(incomes);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold mb-4">Reports</h1>

      {/* Export Button */}
      <Button
        variant="outline"
        onClick={() =>
          exportToCSV("report", [
            ...filteredIncomes.map((i) => ({ type: "income", ...i })),
            ...filteredExpenses.map((e) => ({ type: "expense", ...e })),
          ])
        }
      >
        Export Report CSV
      </Button>

      <DateRangePicker range={range} setRange={setRange} />

      <SummaryCards range={range} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <MonthlyChart range={range} />
        <CategoryChart range={range} />
      </div>
    </div>
  );
}

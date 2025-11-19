"use client";

import AddIncomeDialog from "@/components/income/AddIncomeDialog";
import IncomeTable from "@/components/income/IncomeTable";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { exportToCSV } from "@/lib/export-csv";
import { useIncomeStore } from "@/store/useIncomeStore";
import { useState } from "react";

export default function IncomesPage() {
  const [open, setOpen] = useState(false);
  const incomes = useIncomeStore((s) => s.incomes);

  return (
    <div className="p-6">
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Incomes</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => exportToCSV("incomes", incomes)}
            >
              Export CSV
            </Button>
            <Button onClick={() => setOpen(true)}>+ Add Income</Button>
          </div>
        </CardHeader>
      </Card>

      <IncomeTable incomes={incomes} />

      <AddIncomeDialog open={open} setOpen={setOpen} />
    </div>
  );
}

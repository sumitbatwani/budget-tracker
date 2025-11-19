"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { useIncomeStore } from "@/store/useIncomeStore";
import { useState } from "react";
import AddIncomeDialog from "./AddIncomeDialog";
import IncomeTable from "./IncomeTable";

export default function IncomesPage() {
  const [open, setOpen] = useState(false);
  const incomes = useIncomeStore((s) => s.incomes);

  return (
    <div>
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Income</CardTitle>
          <Button onClick={() => setOpen(true)}>+ Add Income</Button>
        </CardHeader>
      </Card>

      <IncomeTable incomes={incomes} />

      <AddIncomeDialog open={open} setOpen={setOpen} />
    </div>
  );
}

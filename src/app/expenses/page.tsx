"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { exportToCSV } from "@/lib/export-csv";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useExpensesStore } from "@/store/useExpensesStore";

export default function ExpensesPage() {
  const { expenses, addExpense, deleteExpense } = useExpensesStore();
  const categories = useCategoryStore((s) => s.categories);
  const getCategoryColor = (name: string) =>
    categories.find((c) => c.name === name)?.color || "#6b7280"; // fallback gray
    
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Expenses</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => exportToCSV("expenses", expenses)}>
            Export CSV
          </Button>

          {/* Add Expense Modal */}
          <Dialog>
            <DialogTrigger asChild>
              <Button>Add Expense</Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Expense</DialogTitle>
              </DialogHeader>

              <ExpenseForm
                onSubmit={(data) => {
                  addExpense(data);
                  (document.activeElement as HTMLElement)?.blur();
                }}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Expense Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {expenses.map((e) => (
              <TableRow key={e.id}>
                <TableCell>{e.date}</TableCell>
                <TableCell><span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: getCategoryColor(e.category) }}
                />
                {e.category}
              </span></TableCell>
                <TableCell>{e.description}</TableCell>
                <TableCell>₹{e.amount}</TableCell>
                <TableCell>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteExpense(e.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}

            {expenses.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                  No expenses yet. Add your first one!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

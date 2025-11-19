"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useIncomeStore } from "@/store/useIncomeStore";

export default function IncomeTable({ incomes }: any) {
  const deleteIncome = useIncomeStore((s) => s.deleteIncome);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {incomes.length === 0 && (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-6">
              No incomes found.
            </TableCell>
          </TableRow>
        )}

        {incomes.map((income: any) => (
          <TableRow key={income.id}>
            <TableCell>{income.title}</TableCell>
            <TableCell>₹{income.amount}</TableCell>
            <TableCell>{new Date(income.date).toLocaleDateString()}</TableCell>
            <TableCell className="text-right">
              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteIncome(income.id)}
              >
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

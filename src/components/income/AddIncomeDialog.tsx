"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useIncomeStore } from "@/store/useIncomeStore";
import { useState } from "react";

export default function AddIncomeDialog({ open, setOpen }) {
  const addIncome = useIncomeStore((s) => s.addIncome);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const submit = () => {
    if (!title || !amount) return;

    addIncome({
      title,
      amount: Number(amount),
      date: new Date().toISOString(),
    });

    setTitle("");
    setAmount("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Income</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <Label>Amount (₹)</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>

        <Button className="w-full mt-4" onClick={submit}>
          Add Income
        </Button>
      </DialogContent>
    </Dialog>
  );
}

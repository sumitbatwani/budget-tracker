"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useState } from "react";

interface Props {
  onSubmit: (data: {
    date: string;
    source: string;
    category: string;
    amount: number;
  }) => void;
}

export function IncomeForm({ onSubmit }: Props) {
  const categories = useCategoryStore((s) => s.categories);

  const [date, setDate] = useState("");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState(
    categories.length > 0 ? categories[0].name : ""
  );
  const [amount, setAmount] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          date,
          source,
          category,
          amount: Number(amount),
        });
      }}
      className="space-y-4"
    >
      <div>
        <Label>Date</Label>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>

      <div>
        <Label>Source</Label>
        <Input
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="e.g., Salary, Freelancing"
          required
        />
      </div>

      <div>
        <Label>Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.name}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Amount (₹)</Label>
        <Input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <Button type="submit" className="w-full">
        Save Income
      </Button>
    </form>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useState } from "react";
import CategoryTable from "./CategoryTable";

export default function CategoriesView() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#3b82f6");
  const addCategory = useCategoryStore((s) => s.addCategory);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Categories</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>+ Add Category</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Category</DialogTitle>
            </DialogHeader>

            <Input
              placeholder="Category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <div className="mt-4">
              <Label>Color</Label>
              <Input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            </div>

            <Button
              className="mt-4 w-full"
              onClick={() => {
                if (name.trim()) {
                  addCategory(name.trim(), color);
                  setName("");
                  setOpen(false);
                }
              }}
            >
              Save
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      <CategoryTable />
    </div>
  );
}

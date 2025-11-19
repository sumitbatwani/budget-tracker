"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCategoryStore } from "@/store/useCategoryStore";
import { useState } from "react";

export default function CategoryTable() {
  const categories = useCategoryStore((s) => s.categories);
  const updateCategory = useCategoryStore((s) => s.updateCategory);
  const deleteCategory = useCategoryStore((s) => s.deleteCategory);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [editColor, setEditColor] = useState("");

  return (
    <div className="space-y-2">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="flex items-center justify-between p-3 border rounded"
        >
          {editingId === cat.id ? (
            <div className="flex gap-2 items-center">
              <Input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-32"
              />
              <Input
                type="color"
                value={editColor}
                onChange={(e) => setEditColor(e.target.value)}
                className="w-12"
              />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span>{cat.name}</span>
              <span
                className="w-4 h-4 rounded-full border"
                style={{ backgroundColor: cat.color }}
              />
            </div>
          )}


          <div className="flex gap-2">
            {editingId === cat.id ? (
              <Button
                size="sm"
                onClick={() => {
                  updateCategory(cat.id, newName, editColor);
                  setEditingId(null);
                }}
              >
                Save
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditingId(cat.id);
                  setNewName(cat.name);
                  setEditColor(cat.color);
                }}
              >
                Edit
              </Button>
            )}

            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteCategory(cat.id)}
            >
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

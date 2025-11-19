import { Category } from "@/types/category";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCategoryStore = create(
  persist(
    (set) => ({
      categories: [
        { id: "1", name: "Food", color: "#ef4444" },      // red
        { id: "2", name: "Travel", color: "#3b82f6" },    // blue
        { id: "3", name: "Shopping", color: "#a855f7" },  // purple
        { id: "4", name: "Bills", color: "#f59e0b" },     // amber
        { id: "5", name: "Other", color: "#10b981" },     // green
      ] as Category[],

      addCategory: (name: string, color: string) =>
      set((state) => ({
        categories: [
          ...state.categories,
          { id: crypto.randomUUID(), name, color },
        ],
      })),

    updateCategory: (id: string, name: string, color: string) =>
      set((state) => ({
        categories: state.categories.map((c) =>
          c.id === id ? { ...c, name, color } : c
        ),
      })),

      deleteCategory: (id: string) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),
    }),
    { name: "categories-storage" }
  )
);

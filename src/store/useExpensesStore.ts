import { Expense } from "@/types/expense";
import { v4 as uuid } from "uuid";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ExpensesState {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
}

export const useExpensesStore = create(
  persist<ExpensesState>(
    (set) => ({
      expenses: [],

      addExpense: (expense) =>
        set((state) => ({
          expenses: [...state.expenses, { ...expense, id: uuid() }],
        })),

      deleteExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),
    }),

    {
      name: "budget-tracker-expenses", // localStorage key
    }
  )
);

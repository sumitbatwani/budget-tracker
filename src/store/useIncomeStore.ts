import { Income } from "@/types/income";
import { v4 as uuid } from "uuid";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface IncomeState {
  incomes: Income[];
  addIncome: (income: Omit<Income, "id">) => void;
  deleteIncome: (id: string) => void;
}

export const useIncomeStore = create(
  persist<IncomeState>(
    (set) => ({
      incomes: [],

      addIncome: (income) =>
        set((state) => ({
          incomes: [...state.incomes, { ...income, id: uuid() }],
        })),

      deleteIncome: (id) =>
        set((state) => ({
          incomes: state.incomes.filter((i) => i.id !== id),
        })),
    }),
    {
      name: "budget-tracker-incomes",
    }
  )
);

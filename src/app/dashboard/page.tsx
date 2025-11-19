import MonthlySpendingChart from "@/components/dashboard/MonthlySpendingChart";
import SpendingByCategoryChart from "@/components/dashboard/SpendingByCategoryChart";
import SummaryCards from "@/components/dashboard/SummaryCards";

export default function DashboardPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Personal Budget Dashboard</h1>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SpendingByCategoryChart />
        <MonthlySpendingChart />
      </div>
    </div>
  );
}

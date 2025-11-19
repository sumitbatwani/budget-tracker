"use client";

import { cn } from "@/lib/utils";
import { Home, LineChart, Settings, Tag, Wallet } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href);

  const links = [
    { href: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { href: "/expenses", label: "Expenses", icon: <Wallet size={18} /> },
    { href: "/incomes", label: "Incomes", icon: <Wallet size={18} /> },
    { href: "/categories", label: "Categories", icon: <Tag size={18} /> },
    { href: "/reports", label: "Reports", icon: <LineChart size={18} /> },
    { href: "/settings", label: "Settings", icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-sm px-4 py-6 flex flex-col gap-4">
      <h1 className="text-xl font-semibold mb-4">Budget Tracker</h1>

      <nav className="flex flex-col gap-2">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
              isActive(l.href)
                ? "bg-white shadow-sm text-blue-600"
                : "text-gray-700 hover:bg-gray-200/70"
            )}
          >
            {l.icon}
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Footer Profile */}
      <div className="mt-auto border-t border-gray-200 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
            SK
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm">Sumit Kumar</span>
            <span className="text-xs text-gray-500">sumit@example.com</span>
          </div>
        </div>

        <button className="mt-3 w-full text-left text-sm text-gray-600 hover:text-black">
          Manage Account
        </button>
      </div>
    </aside>
  );
}

import Sidebar from "@/components/layout/Sidebar";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Budget Tracker",
  description: "Personal Budget Manager",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Main app layout */}
        <div className="flex min-h-screen bg-gray-100">
          
          {/* Sidebar (client component) */}
          <Sidebar />

          {/* Main content area */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
              <h2 className="text-lg font-medium">Personal Budget Manager</h2>
            </header>

            {/* Page Content */}
            <main className="flex-1 p-6 max-w-7xl mx-auto w-full fade-in">{children}</main>
          </div>

        </div>
      </body>
    </html>
  );
}

import React from "react";
import { Sidebar } from "../organisms/Sidebar";
import { Header } from "../organisms/Header";
import { Outlet } from "react-router-dom";

interface DashboardLayoutProps {
  title?: string;
  headerActions?: React.ReactNode;
  activeItem?:
    | "Dashboard"
    | "Transactions"
    | "Payouts"
    | "Customers"
    | "Settings";
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  title,
  headerActions,
  activeItem,
}) => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar activeItem={activeItem} />

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-y-auto w-full">
          {/* Header */}
          <Header title={title} actions={headerActions} />

          {/* Dashboard Content Area */}
          <div className="p-8 flex flex-col gap-8 max-w-[1400px] w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

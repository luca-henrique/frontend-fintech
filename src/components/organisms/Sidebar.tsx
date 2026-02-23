import React from "react";
import { Icon } from "../atoms/Icon";
import { Avatar } from "../atoms/Avatar";
import { NavItem } from "../molecules/NavItem";

interface SidebarProps {
  activeItem?:
    | "Dashboard"
    | "Transactions"
    | "Payouts"
    | "Customers"
    | "Settings";
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeItem = "Dashboard",
}) => {
  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-primary/10 flex flex-col justify-between p-6">
      <div className="flex flex-col gap-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <Icon name="payments" filled />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              PayCore
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Merchant Portal
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-1">
          <NavItem
            href="/dashboard"
            icon="dashboard"
            label="Dashboard"
            isActive={activeItem === "Dashboard"}
          />
          <NavItem
            href="#"
            icon="receipt_long"
            label="Transactions"
            isActive={activeItem === "Transactions"}
          />
          <NavItem
            href="#"
            icon="account_balance_wallet"
            label="Payouts"
            isActive={activeItem === "Payouts"}
          />
          <NavItem
            href="/dashboard/customers"
            icon="group"
            label="Customers"
            isActive={activeItem === "Customers"}
          />
          <NavItem
            href="#"
            icon="settings"
            label="Settings"
            isActive={activeItem === "Settings"}
          />
        </nav>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
        <Avatar initials="AH" className="bg-primary/20 text-primary" />
        <div className="flex flex-col min-w-0">
          <p className="text-sm font-bold truncate">Alex Henderson</p>
          <p className="text-xs text-slate-500 truncate">Admin Account</p>
        </div>
        <button className="ml-auto text-slate-400 hover:text-primary transition-colors">
          <Icon name="logout" className="text-xl" />
        </button>
      </div>
    </aside>
  );
};

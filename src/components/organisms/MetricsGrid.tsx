import React from "react";
import { MetricCard } from "../molecules/MetricCard";

export const MetricsGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <MetricCard
        title="Total Balance"
        value="$42,509.12"
        icon="account_balance"
        iconBgClass="bg-primary/10"
        iconTextClass="text-primary"
        trend="~12%"
        subtitle="Available for immediate withdrawal"
      />
      <MetricCard
        title="Today's Transactions"
        value="184"
        icon="shopping_cart"
        iconBgClass="bg-orange-50"
        iconTextClass="text-orange-500"
        trend="~8.4%"
        subtitle="Processing volume: $3,210.00"
      />
      <MetricCard
        title="Pending Payouts"
        value="$12,440.00"
        icon="hourglass_empty"
        iconBgClass="bg-blue-50"
        iconTextClass="text-primary"
        subtitle="Expected by Friday, Oct 24"
        trend={
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            4 transfers
          </span>
        }
      />
    </div>
  );
};

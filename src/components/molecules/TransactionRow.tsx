import React from "react";
import { Badge } from "../atoms/Badge";

export interface TransactionData {
  id: string;
  customerName: string;
  amount: string;
  status: "success" | "pending" | "failed";
  date: React.ReactNode;
}

interface TransactionRowProps {
  data: TransactionData;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({ data }) => {
  const getStatusVariant = (
    status: string,
  ): "success" | "warning" | "error" | "neutral" => {
    switch (status) {
      case "success":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "error";
      default:
        return "neutral";
    }
  };

  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      <td className="px-6 py-5 font-mono text-xs text-slate-500">{data.id}</td>
      <td className="px-6 py-5">
        <span className="text-sm text-slate-600">{data.customerName}</span>
      </td>
      <td className="px-6 py-5 text-sm font-bold text-slate-900">
        {data.amount}
      </td>
      <td className="px-6 py-5">
        <Badge variant={getStatusVariant(data.status)}>
          {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
        </Badge>
      </td>
      <td className="px-6 py-5 text-xs text-slate-500 text-right lg:text-left">
        {data.date}
      </td>
    </tr>
  );
};

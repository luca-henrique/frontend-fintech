import React from "react";
import { Icon } from "../atoms/Icon";
import {
  TransactionRow,
  type TransactionData,
} from "../molecules/TransactionRow";

// Dummy data inside component for now, but usually passed via props
const TRANSACTIONS: TransactionData[] = [
  {
    id: "#TXN-8422",
    customerName: "Marcos G. Santos",
    amount: "$1,200.00",
    status: "success",
    date: (
      <>
        Oct 20,
        <br />
        14:22
      </>
    ),
  },
  {
    id: "#TXN-8421",
    customerName: "Sarah O'Connor",
    amount: "$450.00",
    status: "pending",
    date: (
      <>
        Oct 20,
        <br />
        13:45
      </>
    ),
  },
  {
    id: "#TXN-8420",
    customerName: "Cloud Systems Inc.",
    amount: "$2,890.50",
    status: "success",
    date: (
      <>
        Oct 20,
        <br />
        11:10
      </>
    ),
  },
  {
    id: "#TXN-8419",
    customerName: "David Miller",
    amount: "$95.00",
    status: "failed",
    date: (
      <>
        Oct 20,
        <br />
        09:33
      </>
    ),
  },
  {
    id: "#TXN-8418",
    customerName: "Retail Flow S.A.",
    amount: "$1,022.00",
    status: "success",
    date: (
      <>
        Oct 19,
        <br />
        23:58
      </>
    ),
  },
];

export const RecentActivityTable: React.FC = () => {
  return (
    <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-xl border border-primary/5 shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-primary/5 flex items-center justify-between">
        <h4 className="text-lg font-bold">Recent Activity</h4>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <Icon name="filter_list" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#fbfcff] dark:bg-slate-800/50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Transaction ID
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Customer
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Amount
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Status
              </th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {TRANSACTIONS.map((txn) => (
              <TransactionRow key={txn.id} data={txn} />
            ))}
          </tbody>
        </table>
      </div>

      {/* View All */}
      <div className="p-6 mt-auto border-t border-primary/5 flex items-center justify-center">
        <a href="#" className="text-primary text-sm font-bold hover:underline">
          View All Transactions
        </a>
      </div>
    </div>
  );
};

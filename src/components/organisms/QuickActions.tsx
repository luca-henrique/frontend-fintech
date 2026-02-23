import React from "react";
import { ActionTile } from "../molecules/ActionTile";

export const QuickActions: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/5 shadow-sm">
      <h4 className="text-lg font-bold mb-6">Quick Actions</h4>
      <div className="flex flex-col gap-3">
        <ActionTile
          icon="add_card"
          label="Add Balance via Pix/Card"
          variant="primary"
        />
        <ActionTile
          icon="download"
          label="Export CSV Report"
          variant="secondary"
        />
        <ActionTile icon="publish" label="Withdraw Funds" variant="secondary" />
      </div>
    </div>
  );
};

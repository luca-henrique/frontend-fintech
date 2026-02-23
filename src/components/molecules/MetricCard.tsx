import React from "react";
import { Icon } from "../atoms/Icon";

interface MetricCardProps {
  title: string;
  value: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  subtitle?: React.ReactNode;
  trend?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon,
  iconBgClass,
  iconTextClass,
  subtitle,
  trend,
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/5 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">
          {title}
        </span>
        <div className={`p-2 rounded-lg ${iconBgClass} ${iconTextClass}`}>
          <Icon name={icon} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <h3 className="text-3xl font-extrabold">{value}</h3>
        {trend && (
          <p className="text-xs text-emerald-600 font-semibold flex items-center bg-emerald-50 dark:bg-emerald-500/10 px-1.5 rounded">
            {trend}
          </p>
        )}
      </div>
      {subtitle && (
        <p className="text-[10px] text-slate-500 font-medium mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
};

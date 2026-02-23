import React from "react";
import { Icon } from "../atoms/Icon";

interface ActionTileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  variant?: "primary" | "secondary";
}

export const ActionTile: React.FC<ActionTileProps> = ({
  icon,
  label,
  variant = "secondary",
  className = "",
  ...props
}) => {
  const variantClasses = {
    primary: "bg-primary hover:bg-primary/90 text-white",
    secondary:
      "bg-white border border-slate-100 dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-sm",
  };

  const iconColorClass = variant === "secondary" ? "text-slate-600" : "";

  return (
    <button
      className={`flex items-center justify-between w-full p-4 rounded-lg transition-all group ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <div className="flex items-center gap-3">
        <Icon name={icon} className={iconColorClass} />
        <span className="font-bold text-sm">{label}</span>
      </div>
      {variant === "primary" && (
        <Icon
          name="chevron_right"
          className="text-sm opacity-100 transition-opacity"
        />
      )}
    </button>
  );
};

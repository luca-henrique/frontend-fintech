import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "error" | "info" | "neutral" | "dot";
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "neutral",
  children,
  className = "",
  ...props
}) => {
  if (variant === "dot") {
    return (
      <span
        className={`bg-rose-500 rounded-full border-2 border-white dark:border-slate-900 ${className}`}
        {...props}
      />
    );
  }

  const variantClasses = {
    success:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    warning:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    error: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
    info: "bg-blue-100 text-primary dark:bg-primary/10",
    neutral:
      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

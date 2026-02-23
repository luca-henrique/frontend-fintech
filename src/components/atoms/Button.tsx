import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon" | "outline";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  children,
  ...props
}) => {
  const baseClasses =
    "transition-all rounded-lg flex items-center justify-center font-bold";

  const variantClasses = {
    primary:
      "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 py-2.5 px-5 gap-2",
    secondary:
      "bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 py-4 px-4 gap-3",
    outline:
      "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 py-2 w-full text-sm",
    ghost: "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
    icon: "p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative transition-all",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

import React from "react";
import { Icon } from "../atoms/Icon";

interface NavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon: string;
  label: string;
  isActive?: boolean;
}

export const NavItem: React.FC<NavItemProps> = ({
  icon,
  label,
  isActive = false,
  className = "",
  ...props
}) => {
  const activeClass = isActive
    ? "active-nav bg-[#137fec]/10 text-primary"
    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800";

  return (
    <a
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg group transition-all ${activeClass} ${className}`}
      {...props}
    >
      <Icon name={icon} />
      <span className="text-sm font-semibold">{label}</span>
    </a>
  );
};

import React from "react";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import { Badge } from "../atoms/Badge";

interface HeaderProps {
  title?: string;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title = "Pagamentos" }) => {
  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-primary/10 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="icon">
          <Icon name="notifications" />
          <Badge variant="dot" className="absolute top-2 right-2 size-2" />
        </Button>
      </div>
    </header>
  );
};

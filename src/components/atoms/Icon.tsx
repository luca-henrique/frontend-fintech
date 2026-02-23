import React from "react";

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  filled?: boolean;
}

export const Icon: React.FC<IconProps> = ({
  name,
  filled = false,
  className = "",
  ...props
}) => {
  return (
    <span
      className={`material-symbols-outlined ${filled ? "font-bold" : ""} ${className}`}
      {...props}
    >
      {name}
    </span>
  );
};

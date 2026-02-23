import React from "react";

interface AvatarProps {
  initials: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  className = "",
  size = "md",
}) => {
  const sizeClasses = {
    sm: "size-8 text-[10px]",
    md: "size-10 text-sm",
    lg: "size-12 text-base",
  };

  return (
    <div
      className={`rounded-full flex items-center justify-center font-bold ${sizeClasses[size]} ${className}`}
    >
      {initials}
    </div>
  );
};

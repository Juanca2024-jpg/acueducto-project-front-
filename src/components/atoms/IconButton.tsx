import React from "react";

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function IconButton({ className = "", ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-2xl p-2 hover:bg-gray-100 text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 ${className}`}
      aria-label={props["aria-label"] || "Icon button"}
      {...props}
    />
  );
}

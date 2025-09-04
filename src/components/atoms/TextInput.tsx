import React from "react";

type TextInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function TextInput({ className = "", ...props }: TextInputProps) {
  return (
    <input
      type="text"
      className={`w-full rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 ${className}`}
      {...props}
    />
  );
}

"use client";

import React from "react";

type Props = {
  value: number;
  onChange: (n: number) => void;
  options?: number[];
  disabled?: boolean;
};

export default function LimitSelector({
  value,
  onChange,
  options = [10, 20, 50, 100,150, 200, 250],
  disabled = false,
}: Props) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor="limit" className="text-gray-600">
        Límite:
      </label>
      <select
        id="limit"
        className="rounded-2xl border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 disabled:opacity-50"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

"use client";
import { clsx } from "clsx";

type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  className?: string;
};

export default function NumberInput(props: Readonly<Props>) {
  const { label, value, onChange, step = 1, min = 0, className } = props;
  return (
    <label className={clsx("block text-sm mb-2", className)}>
      <span className="block text-xs font-medium text-gray-600 mb-1">
        {label}
      </span>
      <input
        type="number"
        className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        value={value}
        step={step}
        min={min}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(Number(e.target.value))
        }
      />
    </label>
  );
}

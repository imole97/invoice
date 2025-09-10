"use client";
import { clsx } from "clsx";

type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
};

export default function TextInput(props: Readonly<Props>) {
  const { label, value, onChange, placeholder, className } = props;
  return (
    <label className={clsx("block text-sm mb-2", className)}>
      <span className="block text-xs font-medium text-gray-600 mb-1">
        {label}
      </span>
      <input
        className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
        value={value}
        placeholder={placeholder}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
      />
    </label>
  );
}

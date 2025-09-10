"use client";
import { clsx } from "clsx";
import type { ReactNode } from "react";

export default function SectionCard({
  title,
  children,
  className,
}: {
  readonly title: string;
  readonly children: ReactNode;
  readonly className?: string;
}) {
  return (
    <section
      className={clsx(
        "bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4",
        className
      )}
    >
      <h3 className="text-sm font-semibold text-gray-800 mb-3">{title}</h3>
      {children}
    </section>
  );
}

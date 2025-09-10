"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { clsx } from "clsx";

type Props = {
  label: string;
  value: string; // ISO date (yyyy-MM-dd)
  onChange: (iso: string) => void;
  className?: string;
};

function toISO(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function fromISO(iso?: string) {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  return isNaN(date.getTime()) ? null : date;
}

export default function DateInput({
  label,
  value,
  onChange,
  className,
}: Readonly<Props>) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const selected = useMemo(() => fromISO(value) || new Date(), [value]);
  const [view, setView] = useState<Date>(selected);
  const [text, setText] = useState<string>(value || "");
  const [panelStyle, setPanelStyle] = useState<CSSProperties>({});
  const monthNames = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) =>
        new Date(2000, i, 1).toLocaleString(undefined, { month: "long" })
      ),
    []
  );

  // Compute popover position whenever opened and on resize/scroll
  usePopoverPosition(open, inputRef, panelRef, setPanelStyle);

  useEffect(() => {
    setText(value || "");
  }, [value]);

  useEffect(() => {
    function onMouseDown(e: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  // Build a fixed 6x7 grid keyed by actual date objects for stable keys
  const start = new Date(year, month, 1 - firstDay);
  const cells: { date: Date; inMonth: boolean }[] = Array.from(
    { length: 42 },
    (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return { date: d, inMonth: d.getMonth() === month };
    }
  );

  const onSelect = (d: number) => {
    const dt = new Date(year, month, d);
    onChange(toISO(dt));
    setOpen(false);
  };

  const parseTyped = (raw: string): Date | null => {
    const s = raw.trim();
    if (!s) return null;
    // Normalize separators
    let sep: string | null = null;
    if (s.includes("/")) {
      sep = "/";
    } else if (s.includes("-")) {
      sep = "-";
    }
    if (!sep) {
      return null;
    }
    const parts = s.split(sep).map((p) => p.trim());
    if (parts.length !== 3) return null;
    // If first is 4-digit year -> y-m-d style
    if (/^\d{4}$/.test(parts[0])) {
      const [yy, mm, dd] = parts.map(Number);
      const dt = new Date(yy, (mm || 1) - 1, dd || 1);
      return isNaN(dt.getTime()) ? null : dt;
    }
    // Otherwise assume d-m-y (common in NG)
    const [dd, mm, yy] = parts.map(Number);
    const fullYear = yy < 100 ? 2000 + yy : yy; // simple pivot
    const dt = new Date(fullYear, (mm || 1) - 1, dd || 1);
    return isNaN(dt.getTime()) ? null : dt;
  };

  const commitTyped = () => {
    const dt = parseTyped(text);
    if (dt) {
      onChange(toISO(dt));
      setView(dt);
    } else {
      setText(value || "");
    }
  };

  return (
    <label className={clsx("block text-sm mb-2", className)}>
      <span className="block text-xs font-medium text-gray-600 mb-1">
        {label}
      </span>
      <div className="relative">
        <input
          ref={inputRef}
          value={text}
          placeholder="YYYY-MM-DD or DD/MM/YYYY"
          onFocus={() => setOpen(true)}
          onChange={(e) => setText(e.target.value)}
          onBlur={commitTyped}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitTyped();
            }
          }}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
        />
        {open && (
          <div
            ref={panelRef}
            className="z-50 w-72 bg-white border border-gray-200 rounded-lg shadow-lg p-3"
            style={panelStyle}
          >
            <div className="flex items-center justify-between mb-2 gap-2">
              <button
                type="button"
                className="px-2 py-1 text-sm rounded border border-gray-200 hover:bg-gray-50"
                onClick={() =>
                  setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))
                }
                aria-label="Previous month"
              >
                ‹
              </button>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Select month"
                  className="text-sm rounded border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  value={month}
                  onChange={(e) => {
                    const m = Number(e.target.value);
                    setView(new Date(year, m, 1));
                  }}
                >
                  {monthNames.map((name, i) => (
                    <option key={name} value={i}>
                      {name}
                    </option>
                  ))}
                </select>
                <input
                  aria-label="Year"
                  type="number"
                  className="w-20 text-sm rounded border border-gray-300 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  value={year}
                  min={1900}
                  max={2100}
                  onChange={(e) => {
                    const y = Number(e.target.value) || year;
                    const clamped = Math.min(2100, Math.max(1900, y));
                    setView(new Date(clamped, month, 1));
                  }}
                />
              </div>
              <button
                type="button"
                className="px-2 py-1 text-sm rounded border border-gray-200 hover:bg-gray-50"
                onClick={() =>
                  setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))
                }
                aria-label="Next month"
              >
                ›
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
              {"SMTWTFS".split("").map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {cells.map(({ date, inMonth }) => {
                const d = date.getDate();
                const key = toISO(date);
                if (!inMonth) return <div key={key} className="h-8" />;
                const isSelected =
                  selected.getFullYear() === year &&
                  selected.getMonth() === month &&
                  selected.getDate() === d;
                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => onSelect(d)}
                    className={clsx(
                      "h-8 rounded text-sm",
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "hover:bg-emerald-50 text-gray-700"
                    )}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                className="text-sm px-2 py-1 rounded border border-gray-200 hover:bg-gray-50"
                onClick={() => setView(new Date())}
              >
                Today
              </button>
              <button
                type="button"
                className="text-sm px-3 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={() => {
                  onChange(toISO(new Date()));
                  setOpen(false);
                }}
              >
                Set to Today
              </button>
            </div>
          </div>
        )}
      </div>
    </label>
  );
}

// Position the popover relative to input; flip above if not enough space and clamp horizontally
function usePopoverPosition(
  open: boolean,
  inputRef: React.RefObject<HTMLInputElement>,
  panelRef: React.RefObject<HTMLDivElement>,
  setPanelStyle: (s: CSSProperties) => void
) {
  useEffect(() => {
    if (!open) return;
    const padding = 8;

    const compute = () => {
      const input = inputRef.current;
      const panel = panelRef.current;
      if (!input || !panel) return;

      const rect = input.getBoundingClientRect();
      // ensure panel is measurable: temporarily set visibility hidden fixed
      panel.style.position = "fixed";
      panel.style.visibility = "hidden";
      panel.style.left = "0px";
      panel.style.top = "0px";
      const panelWidth = panel.offsetWidth || 288;
      const panelHeight = panel.offsetHeight || 320;
      panel.style.visibility = "";

      // Place below by default, flip if overflows bottom
      let top = rect.bottom + padding;
      if (top + panelHeight > window.innerHeight - padding) {
        top = Math.max(padding, rect.top - panelHeight - padding);
      }
      // Horizontal clamp
      let left = rect.left;
      if (left + panelWidth > window.innerWidth - padding) {
        left = window.innerWidth - padding - panelWidth;
      }
      left = Math.max(padding, left);

      setPanelStyle({ position: "fixed", top, left });
    };

    // initial
    requestAnimationFrame(compute);
    // recompute on resize/scroll
    const onScroll = () => compute();
    const onResize = () => compute();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, inputRef, panelRef, setPanelStyle]);
}

// Hook usage was originally patched via IIFE placeholder; now integrated above.

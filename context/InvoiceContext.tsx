"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { InvoiceData, InvoiceItem, Party } from "@/lib/types";

type Ctx = {
  data: InvoiceData;
  updateFrom: (p: Partial<Party>) => void;
  updateTo: (p: Partial<Party>) => void;
  updateMeta: (p: Partial<InvoiceData["meta"]>) => void;
  updatePayment: (p: Partial<InvoiceData["payment"]>) => void;
  addItem: () => void;
  updateItem: (id: string, p: Partial<InvoiceItem>) => void;
  removeItem: (id: string) => void;
  subtotal: number;
  total: number;
  balanceDue: number;
};

const defaultData: InvoiceData = {
  from: {
    name: "Ad4tech Material LLC",
    address1: "67h, Martin street",
    address2: "Alexander road",
    city: "576832",
    phone: "+123456789",
    email: "ad4example@gmail.com",
  },
  to: {
    name: "Green1 Materials LLC",
    address1: "#34, Car street",
    address2: "City park",
    country: "Honk Kong",
  },
  items: [
    { id: "1", description: "Desktop furniture", qty: 1, rate: 232 },
    {
      id: "2",
      description: "Plumbing and electrical services",
      qty: 2,
      rate: 514,
    },
    { id: "3", description: "Water tank repair works", qty: 2, rate: 152 },
  ],
  meta: {
    number: "INV-005",
    issueDate: "2021-06-22",
    dueDate: "2021-06-27",
  },
  payment: {
    instructions: "Payment Instructions",
    payTo: "John Doe",
    paidAmount: 232,
    paidDate: "2021-06-22",
  },
  logoUrl: "/logo-placeholder.svg",
};

const InvoiceContext = createContext<Ctx | null>(null);

export function InvoiceProvider({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const [data, setData] = useState<InvoiceData>(defaultData);

  const subtotal = useMemo(
    () =>
      data.items.reduce(
        (s: number, it: InvoiceItem) => s + it.qty * it.rate,
        0
      ),
    [data.items]
  );
  const total = subtotal;
  const balanceDue = Math.max(0, total - (data.payment.paidAmount || 0));

  const updateFrom = (p: Partial<Party>) =>
    setData((d: InvoiceData) => ({ ...d, from: { ...d.from, ...p } }));
  const updateTo = (p: Partial<Party>) =>
    setData((d: InvoiceData) => ({ ...d, to: { ...d.to, ...p } }));
  const updateMeta = (p: Partial<InvoiceData["meta"]>) =>
    setData((d: InvoiceData) => ({ ...d, meta: { ...d.meta, ...p } }));
  const updatePayment = (p: Partial<InvoiceData["payment"]>) =>
    setData((d: InvoiceData) => ({ ...d, payment: { ...d.payment, ...p } }));

  const addItem = () =>
    setData((d: InvoiceData) => ({
      ...d,
      items: [
        ...d.items,
        { id: crypto.randomUUID(), description: "", qty: 1, rate: 0 },
      ],
    }));

  const updateItem = (id: string, p: Partial<InvoiceItem>) =>
    setData((d: InvoiceData) => ({
      ...d,
      items: d.items.map((it: InvoiceItem) =>
        it.id === id ? { ...it, ...p } : it
      ),
    }));

  const removeItem = (id: string) =>
    setData((d: InvoiceData) => ({
      ...d,
      items: d.items.filter((it: InvoiceItem) => it.id !== id),
    }));

  const value: Ctx = useMemo(
    () => ({
      data,
      updateFrom,
      updateTo,
      updateMeta,
      updatePayment,
      addItem,
      updateItem,
      removeItem,
      subtotal,
      total,
      balanceDue,
    }),
    [data, subtotal, total, balanceDue]
  );

  return (
    <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>
  );
}

export const useInvoice = () => {
  const ctx = useContext(InvoiceContext);
  if (!ctx) throw new Error("useInvoice must be used within InvoiceProvider");
  return ctx;
};

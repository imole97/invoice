"use client";
import SectionCard from "@/components/ui/SectionCard";
import TextInput from "@/components/ui/TextInput";
import NumberInput from "@/components/ui/NumberInput";
import DateInput from "@/components/ui/DateInput";
import { useInvoice } from "@/context/InvoiceContext";

export default function FormPanel() {
  const {
    data,
    updateFrom,
    updateTo,
    updateMeta,
    updatePayment,
    updateItem,
    addItem,
    removeItem,
  } = useInvoice();

  const items = data.items;

  return (
    <div className="space-y-4">
      <SectionCard title="Your Company">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextInput
            label="Name"
            value={data.from.name}
            onChange={(v) => updateFrom({ name: v })}
          />
          <TextInput
            label="Email"
            value={data.from.email || ""}
            onChange={(v) => updateFrom({ email: v })}
          />
          <TextInput
            label="Phone"
            value={data.from.phone || ""}
            onChange={(v) => updateFrom({ phone: v })}
          />
          <TextInput
            label="Address line 1"
            value={data.from.address1 || ""}
            onChange={(v) => updateFrom({ address1: v })}
          />
          <TextInput
            label="Address line 2"
            value={data.from.address2 || ""}
            onChange={(v) => updateFrom({ address2: v })}
          />
          <TextInput
            label="City/Zip"
            value={data.from.city || ""}
            onChange={(v) => updateFrom({ city: v })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Bill To">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextInput
            label="Client Name"
            value={data.to.name}
            onChange={(v) => updateTo({ name: v })}
          />
          <TextInput
            label="Country"
            value={data.to.country || ""}
            onChange={(v) => updateTo({ country: v })}
          />
          <TextInput
            label="Address line 1"
            value={data.to.address1 || ""}
            onChange={(v) => updateTo({ address1: v })}
          />
          <TextInput
            label="Address line 2"
            value={data.to.address2 || ""}
            onChange={(v) => updateTo({ address2: v })}
          />
          <TextInput
            label="City/Area"
            value={data.to.city || ""}
            onChange={(v) => updateTo({ city: v })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Invoice Details">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <TextInput
            label="Invoice No"
            value={data.meta.number}
            onChange={(v) => updateMeta({ number: v })}
          />
          <DateInput
            label="Issue Date"
            value={data.meta.issueDate}
            onChange={(v) => updateMeta({ issueDate: v })}
          />
          <DateInput
            label="Due Date"
            value={data.meta.dueDate}
            onChange={(v) => updateMeta({ dueDate: v })}
          />
        </div>
      </SectionCard>

      <SectionCard title="Line Items">
        <div className="space-y-3">
          {items.map((it: (typeof data.items)[number]) => (
            <div
              key={it.id}
              className="grid grid-cols-1 sm:grid-cols-6 gap-2 items-end"
            >
              <div className="sm:col-span-3">
                <TextInput
                  label="Description"
                  value={it.description}
                  onChange={(v) => updateItem(it.id, { description: v })}
                />
              </div>
              <div className="sm:col-span-1">
                <NumberInput
                  label="Qty"
                  value={it.qty}
                  onChange={(v) => updateItem(it.id, { qty: v })}
                  min={0}
                />
              </div>
              <div className="sm:col-span-1">
                <NumberInput
                  label="Rate"
                  value={it.rate}
                  onChange={(v) => updateItem(it.id, { rate: v })}
                  min={0}
                />
              </div>
              <div className="sm:col-span-1">
                <button
                  className="w-full text-sm rounded border border-emerald-300 text-emerald-700 py-2 hover:bg-emerald-50"
                  onClick={() => removeItem(it.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            className="text-sm rounded bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700"
            onClick={addItem}
          >
            Add Item
          </button>
        </div>
      </SectionCard>

      <SectionCard title="Payment">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextInput
            label="Payment Instructions Title"
            value={data.payment.instructions || ""}
            onChange={(v) => updatePayment({ instructions: v })}
          />
          <TextInput
            label="Pay Cheque to"
            value={data.payment.payTo || ""}
            onChange={(v) => updatePayment({ payTo: v })}
          />
          <NumberInput
            label="Paid Amount"
            value={data.payment.paidAmount || 0}
            onChange={(v) => updatePayment({ paidAmount: v })}
          />
          <DateInput
            label="Paid Date"
            value={data.payment.paidDate || ""}
            onChange={(v) => updatePayment({ paidDate: v })}
          />
        </div>
      </SectionCard>
    </div>
  );
}

"use client";
import { useInvoice } from "@/context/InvoiceContext";
import { currency } from "@/lib/format";

export default function InvoicePreview() {
  const { data, subtotal, total, balanceDue } = useInvoice();

  return (
    <div
      id="invoice-preview"
      className="a4 mx-auto bg-white shadow-sm border border-gray-200 max-w-full"
    >
      {/* Top Header */}
      <div className="px-6 md:px-10 pt-6 md:pt-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-emerald-600 tracking-wide text-center">
          INVOICE
        </h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left - From */}
          <div>
            <h2 className="font-semibold text-emerald-600">{data.from.name}</h2>
            <div className="text-sm text-gray-700 leading-5 mt-1">
              {data.from.address1 && <div>{data.from.address1}</div>}
              {data.from.address2 && <div>{data.from.address2}</div>}
              {data.from.city && <div>{data.from.city}</div>}
              {data.from.phone && <div>Mobile: {data.from.phone}</div>}
              {data.from.email && <div>Email: {data.from.email}</div>}
            </div>
          </div>
          {/* Right - Logo */}
          <div className="flex items-start md:justify-end">
            {/* Placeholder logo */}
            <div className="flex items-center gap-2">
              <img
                src="/global-oaks.png"
                alt="Logo"
                width={72}
                height={36}
                loading="eager"
                decoding="sync"
                crossOrigin="anonymous"
                className="rounded-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bill To and Invoice Meta */}
      <div className="px-6 md:px-10 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-4">
          <div>
            <div className="text-emerald-600 font-semibold">Bill To</div>
            <div className="mt-2 text-sm text-gray-700 leading-5">
              <div>{data.to.name}</div>
              {data.to.address1 && <div>{data.to.address1}</div>}
              {data.to.address2 && <div>{data.to.address2}</div>}
              {data.to.city && <div>{data.to.city}</div>}
              {data.to.country && <div>{data.to.country}</div>}
            </div>
          </div>
          <div className="md:justify-self-end text-sm text-gray-700">
            <div className="grid grid-cols-[auto,1fr] gap-x-6 gap-y-1">
              <div className="font-semibold">Invoice No :</div>
              <div className="font-semibold">{data.meta.number}</div>
              <div>Invoice Date :</div>
              <div>
                {new Date(data.meta.issueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
              </div>
              <div>Due Date :</div>
              <div>
                {new Date(data.meta.dueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="px-6 md:px-10 mt-6 overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-emerald-600 text-white">
              <th className="text-left font-semibold px-3 py-2 w-12">SN.</th>
              <th className="text-left font-semibold px-3 py-2">Description</th>
              <th className="text-right font-semibold px-3 py-2 w-20">Qty</th>
              <th className="text-right font-semibold px-3 py-2 w-28">Rate</th>
              <th className="text-right font-semibold px-3 py-2 w-32">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((it, idx) => (
              <tr key={it.id} className={idx % 2 === 1 ? "bg-emerald-50" : ""}>
                <td className="px-3 py-2 align-top">{idx + 1}</td>
                <td className="px-3 py-2 align-top">{it.description}</td>
                <td className="px-3 py-2 text-right align-top">{it.qty}</td>
                <td className="px-3 py-2 text-right align-top">
                  {currency(it.rate)}
                </td>
                <td className="px-3 py-2 text-right align-top">
                  {currency(it.qty * it.rate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment and Totals */}
      <div className="px-6 md:px-10 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-emerald-600 font-semibold">
              {data.payment.instructions || "Payment Instructions"}
            </div>
            <div className="text-sm text-gray-600 mt-3">
              <div className="text-gray-400">Pay Cheque to</div>
              <div className="text-gray-800 font-medium">
                {data.payment.payTo || ""}
              </div>
            </div>
          </div>
          <div className="justify-self-end text-sm w-80">
            <div className="grid grid-cols-[1fr,auto] gap-y-2">
              <div className="text-right">Subtotal</div>
              <div className="text-right font-medium">{currency(subtotal)}</div>
              <div className="text-right font-semibold">Total</div>
              <div className="text-right font-semibold">{currency(total)}</div>
              <div className="text-right text-gray-600">
                Paid (
                {new Date(
                  data.payment.paidDate || Date.now()
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                })}
                )
              </div>
              <div className="text-right text-gray-600">
                {currency(data.payment.paidAmount || 0)}
              </div>
              <div className="border-t col-span-2 my-2" />
              <div className="text-right font-semibold">Balance Due</div>

              <div className="text-right pl-1 font-semibold">
                {currency(balanceDue)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature */}
      <div className="px-10 mt-10">
        <div className="grid grid-cols-2">
          <div />
          <div className="justify-self-end text-center">
            <div className="text-gray-500 text-sm">Authorized Signatory</div>
          </div>
        </div>
      </div>
    </div>
  );
}

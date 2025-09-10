"use client";
import { useState } from "react";
import { InvoiceProvider } from "@/context/InvoiceContext";
import FormPanel from "@/components/FormPanel";
import InvoicePreview from "@/components/InvoicePreview";
import PDFDownloadButton from "@/components/PDFDownloadButton";

export default function Page() {
  const [tab, setTab] = useState<"form" | "preview">("form");
  return (
    <InvoiceProvider>
      <div className="min-h-screen p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Mobile tabs for seamless navigation */}
          <div className="lg:hidden mb-4 flex items-center gap-2">
            <button
              className={`flex-1 rounded px-3 py-2 text-sm border ${
                tab === "form"
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
              onClick={() => setTab("form")}
            >
              Edit
            </button>
            <button
              className={`flex-1 rounded px-3 py-2 text-sm border ${
                tab === "preview"
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
              onClick={() => setTab("preview")}
            >
              Preview
            </button>
            <PDFDownloadButton />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-x-hidden">
            {/* Left: Form */}
            <div className={tab === "form" ? "block" : "hidden lg:block"}>
              <div className="hidden lg:flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">
                  Upload Invoice Details
                </h2>
                <PDFDownloadButton />
              </div>
              <FormPanel />
            </div>

            {/* Right: Preview */}
            <div className={tab === "preview" ? "block" : "hidden lg:block"}>
              <InvoicePreview />
            </div>
          </div>
        </div>
      </div>
    </InvoiceProvider>
  );
}

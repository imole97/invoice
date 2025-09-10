"use client";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useState } from "react";

// Helpers
const waitForFonts = () => (document as any).fonts?.ready ?? Promise.resolve();
const imageLoadPromise = (img: HTMLImageElement) =>
  new Promise<void>((resolve) => {
    if (img.complete && img.naturalWidth > 0) return resolve();
    const done = () => resolve();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
const waitForImagesIn = (root: HTMLElement) => {
  const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("img"));
  return Promise.all(imgs.map(imageLoadPromise));
};

export default function PDFDownloadButton() {
  const [loading, setLoading] = useState(false);

  const onDownload = async () => {
    if (loading) return;
    setLoading(true);
    const source = document.getElementById("invoice-preview");
    if (!source) return;

    // Clone the invoice and render offscreen at fixed A4 CSS width so mobile viewport doesn't affect sizing
    const clone = source.cloneNode(true) as HTMLElement;
    clone.id = "invoice-preview-capture"; // avoid matching mobile media query selector (#invoice-preview.a4)
    clone.style.width = "794px"; // ~210mm at 96dpi
    clone.style.minHeight = "auto"; // let content define height
    clone.style.position = "fixed";
    clone.style.left = "-10000px"; // keep offscreen
    clone.style.top = "0";
    clone.style.zIndex = "-1";
    clone.style.backgroundColor = "#ffffff";
    // Add a bit of bottom padding so the last line doesn't get cut on page boundary
    clone.style.paddingBottom = "24px";
    document.body.appendChild(clone);

    // Ensure fonts and images are loaded in the clone
    await Promise.all([waitForFonts(), waitForImagesIn(clone)]);

    // Measure clone and render to canvas with high scale for sharpness
    const width = clone.offsetWidth; // should be 794px
    const height = clone.scrollHeight; // full content height
    const canvas = await html2canvas(clone, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      width,
      height,
      windowWidth: width,
      windowHeight: height,
      scrollX: 0,
      scrollY: 0,
    });

    // Clean up the clone from DOM
    clone.remove();

    const imgData = canvas.toDataURL("image/png");

    // Create A4 portrait PDF and paginate if content exceeds one page
    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Scale the rendered image to full page width; compute proportional height
    const renderW = pageWidth;
    const renderH = (canvas.height * renderW) / canvas.width;

    let heightLeft = renderH;
    let position = 0;
    // Use a small overlap to avoid cutting text at page boundaries
    const pageBreakOverlap = 6; // pts
    const pageHeightEffective = pageHeight - pageBreakOverlap;

    // First page
    pdf.addImage(imgData, "PNG", 0, position, renderW, renderH);
    heightLeft -= pageHeightEffective;

    // Additional pages (if needed)
    while (heightLeft > 0) {
      pdf.addPage();
      position = heightLeft - renderH; // shift image up to show next slice
      pdf.addImage(imgData, "PNG", 0, position, renderW, renderH);
      heightLeft -= pageHeightEffective;
    }
    // iOS Safari often blocks programmatic downloads; open in new tab as a fallback
    const ua = navigator.userAgent || "";
    const isIPhoneIPad = /iPad|iPhone|iPod/.test(ua);
    const isTouchMac = (navigator as any).maxTouchPoints > 1 && /Mac/.test(ua);
    const isIOS = isIPhoneIPad || isTouchMac;
    try {
      if (isIOS) {
        const blobUrl = pdf.output("bloburl");
        window.open(blobUrl, "_blank");
      } else {
        pdf.save("invoice.pdf");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={onDownload}
      type="button"
      disabled={loading}
      className="no-print rounded bg-emerald-600 text-white text-sm px-4 py-2 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? "Generating…" : "Download PDF"}
    </button>
  );
}

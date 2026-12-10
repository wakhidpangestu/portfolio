"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";

export function CvToolbar({ pdfUrl }: { pdfUrl: string }) {
  return (
    <div className="print:hidden sticky top-4 z-40 mx-auto mb-5 flex w-full max-w-[820px] flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/90 px-4 py-2.5 ring-1 ring-black/[0.06] backdrop-blur-xl sm:rounded-full sm:px-5">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-medium text-[#424245] transition hover:bg-[#f5f5f7] hover:text-[#111315]"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to Portfolio
      </Link>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-[13px] font-medium text-[#111315] ring-1 ring-black/[0.06] transition hover:bg-[#ebebef]"
        >
          <Printer className="size-3.5" aria-hidden="true" />
          Print
        </button>
        <a
          href={pdfUrl}
          download="CV_Wakhid_Pangestu.pdf"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#111315] px-4 py-1.5 text-[13px] font-medium text-white transition hover:bg-black"
        >
          <Download className="size-3.5" aria-hidden="true" />
          Download PDF
        </a>
      </div>
    </div>
  );
}

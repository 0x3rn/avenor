"use client";

import { AlertTriangle } from "lucide-react";
import Link from "next/link";

export default function GlobalRouteError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FC] px-4 py-12 text-[#30415D]">
      <div className="w-full max-w-md rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 sm:p-8 text-center space-y-5 shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#FDECEF] border border-[#F6C8D1] text-[#BF4256]">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-2.5">
          <p className="text-[14px] font-semibold text-[#BF4256] m-0">Something went wrong</p>
          <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#17243A] m-0">
            We couldn&apos;t load this page.
          </h1>
          <p className="text-[15px] leading-[1.6] text-[#475569] m-0">
            This is a temporary issue on our side. Your saved workspace data and connected tools
            were not affected.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] px-5 text-[15px] font-medium text-white transition-colors cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] hover:bg-[#F0F4FA] px-5 text-[15px] font-medium text-[#17243A] no-underline transition-colors"
          >
            Go to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

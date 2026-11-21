import { Compass } from "lucide-react";
import Link from "next/link";
import { PublicSiteShell } from "@/components/marketing/public-site-shell";

export default function NotFound() {
  return (
    <PublicSiteShell>
      <div className="flex flex-col items-center justify-center px-4 py-20 text-[#30415D]">
        <div className="w-full max-w-md rounded-[16px] border border-[#DFE6F0] bg-[#FFFFFF] p-6 sm:p-8 text-center space-y-5 shadow-[0_1px_2px_rgba(23,36,58,0.04)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#F0F4FA] border border-[#DFE6F0] text-[#17243A]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2.5">
            <p className="text-[14px] font-semibold text-[#5157D9] m-0">Page not found</p>
            <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#17243A] m-0">
              We couldn&apos;t find that page.
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#475569] m-0">
              The link may be out of date, or the page may have moved. Use one of the options below
              to get back on track.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link
              href="/"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[10px] bg-[#5157D9] px-5 text-[15px] font-medium text-white no-underline hover:bg-[#4047BD] transition-colors duration-150"
            >
              Go to homepage
            </Link>
            <Link
              href="/login"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#17243A] no-underline hover:bg-[#F0F4FA] transition-colors duration-150"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </PublicSiteShell>
  );
}

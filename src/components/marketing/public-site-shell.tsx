"use client";

import { SignalAtlasLogo } from "@avenor/ui";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

const PRIMARY_NAV_ITEMS = [
  { href: "/#how-it-works", label: "How it works", matchPath: null },
  { href: "/security", label: "Security", matchPath: "/security" },
  { href: "/pricing", label: "Pricing", matchPath: "/pricing" },
  { href: "/help", label: "Help", matchPath: "/help" },
] as const;

export function PublicSiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#DFE6F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:h-11 focus:items-center focus:rounded-[10px] focus:bg-[#17243A] focus:px-4 focus:text-[15px] focus:font-medium focus:text-white focus:no-underline"
      >
        Skip to main content
      </a>

      <div className="max-w-[1280px] mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="no-underline inline-flex items-center min-h-[44px]">
            <SignalAtlasLogo showWordmark showTag />
          </Link>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-2 text-[15px] font-medium"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              item.matchPath !== null &&
              (pathname === item.matchPath ||
                (item.matchPath === "/help" && pathname === "/contact"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center h-10 px-3.5 rounded-[10px] no-underline transition-colors duration-150 ${
                  isActive
                    ? "bg-[#EEF0FF] text-[#5157D9] font-semibold"
                    : "text-[#30415D] hover:text-[#17243A] hover:bg-[#F0F4FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center justify-center h-10 px-3.5 rounded-[10px] text-[15px] font-medium text-[#30415D] hover:text-[#17243A] hover:bg-[#F0F4FA] no-underline transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-1.5 h-10 bg-[#5157D9] hover:bg-[#4047BD] text-white text-[15px] font-medium px-4 rounded-[10px] no-underline transition-colors duration-150"
          >
            <span>Create free workspace</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/signup"
            className="hidden sm:inline-flex items-center justify-center h-11 px-4 rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] text-white text-[14px] font-medium no-underline transition-colors duration-150"
          >
            Create workspace
          </Link>
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-site-menu"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] text-[#17243A] hover:bg-[#F0F4FA] transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-site-menu"
          className="lg:hidden border-t border-[#DFE6F0] bg-[#FFFFFF] px-4 sm:px-6 py-4 space-y-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.matchPath !== null &&
                (pathname === item.matchPath ||
                  (item.matchPath === "/help" && pathname === "/contact"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center min-h-[44px] px-3 rounded-[10px] text-[16px] font-medium no-underline transition-colors duration-150 ${
                    isActive
                      ? "bg-[#EEF0FF] text-[#5157D9] font-semibold"
                      : "text-[#17243A] hover:bg-[#F0F4FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#integrations"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-[10px] text-[16px] font-medium text-[#17243A] hover:bg-[#F0F4FA] no-underline transition-colors duration-150"
            >
              Connected tools
            </Link>
          </nav>

          <div className="pt-3 border-t border-[#DFE6F0] flex flex-col gap-2.5">
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#5157D9] hover:bg-[#4047BD] px-4 text-[15px] font-medium text-white no-underline transition-colors duration-150"
            >
              <span>Create free workspace</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[#C7D2E3] bg-[#FFFFFF] hover:bg-[#F0F4FA] px-4 text-[15px] font-medium text-[#17243A] no-underline transition-colors duration-150"
            >
              Sign in
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function PublicSiteFooter() {
  return (
    <footer className="bg-[#F0F4FA] border-t border-[#DFE6F0] pt-16 pb-12 px-4 sm:px-6 text-[15px] text-[#30415D]">
      <div className="max-w-[1280px] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="no-underline inline-flex items-center">
              <SignalAtlasLogo showWordmark showTag />
            </Link>
            <p className="text-[15px] leading-[1.65] text-[#30415D] max-w-sm m-0">
              A read-only dashboard for traffic, search clicks, cloud costs, databases, deploys, and
              uptime across all your websites and apps.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Product</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 text-[15px]">
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  How it works
                </Link>
              </li>
              <li>
                <Link
                  href="/#what-it-tracks"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  What it tracks
                </Link>
              </li>
              <li>
                <Link
                  href="/#integrations"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Connected tools
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Trust &amp; legal</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 text-[15px]">
              <li>
                <Link
                  href="/security"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Security overview
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Terms of service
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[14px] font-semibold text-[#17243A] m-0">Support &amp; account</h4>
            <ul className="space-y-2.5 list-none p-0 m-0 text-[15px]">
              <li>
                <Link
                  href="/help"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Help &amp; FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Contact support
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  className="text-[#30415D] hover:text-[#17243A] no-underline transition-colors"
                >
                  Create free workspace
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#DFE6F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-[#475569]">
          <span>© 2026 Avenor. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy" className="text-[#475569] hover:text-[#17243A] no-underline">
              Privacy policy
            </Link>
            <Link href="/terms" className="text-[#475569] hover:text-[#17243A] no-underline">
              Terms of service
            </Link>
            <Link href="/security" className="text-[#475569] hover:text-[#17243A] no-underline">
              Security
            </Link>
            <Link href="/contact" className="text-[#475569] hover:text-[#17243A] no-underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PublicSiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#30415D]">
      <PublicSiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicSiteFooter />
    </div>
  );
}

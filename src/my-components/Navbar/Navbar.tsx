"use client";

import { useAuth } from "@/lib/AuthProvider";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/auth/login");
  }

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[#0F766E]"
          >
            مكالمة
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 text-sm md:flex">
            <Link
              href="/slot/booking"
              className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                isActive("/slot/booking")
                  ? "bg-[#0F766E]/10 font-semibold text-[#0F766E]"
                  : "font-medium text-[#64748B] hover:text-[#0F766E]"
              }`}
            >
              স্লট দেখুন
            </Link>

            {loading ? null : user ? (
              <>
                <Link
                  href="/slot/my-booking"
                  className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                    isActive("/slot/my-booking")
                      ? "bg-[#0F766E]/10 font-semibold text-[#0F766E]"
                      : "font-medium text-[#64748B] hover:text-[#0F766E]"
                  }`}
                >
                  আমার বুকিং
                </Link>
                <Link
                  href="/slot/create"
                  className={`rounded-xl px-4 py-2 font-semibold text-white transition-colors ${
                    isActive("/slot/create")
                      ? "bg-[#115E59] ring-2 ring-[#0F766E]/30 ring-offset-2"
                      : "bg-[#0F766E] hover:bg-[#115E59]"
                  }`}
                >
                  + স্লট তৈরি করুন
                </Link>
                <div className="flex items-center gap-3 border-l border-[#E2E8F0] pl-4">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F766E]/15 text-xs font-bold text-[#0F766E]">
                      {(user.name || "U").charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-[#0F172A]">
                      স্বাগতম, {user.name}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                  >
                    লগআউট
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                    isActive("/auth/login")
                      ? "bg-[#0F766E]/10 font-semibold text-[#0F766E]"
                      : "font-medium text-[#64748B] hover:text-[#0F766E]"
                  }`}
                >
                  লগইন
                </Link>
                <Link
                  href="/auth/register"
                  className={`rounded-xl px-4 py-2 font-semibold text-white transition-colors ${
                    isActive("/auth/register")
                      ? "bg-[#115E59] ring-2 ring-[#0F766E]/30 ring-offset-2"
                      : "bg-[#0F766E] hover:bg-[#115E59]"
                  }`}
                >
                  সাইন আপ
                </Link>
              </>
            )}
          </div>

          {/* Mobile Top-Right Actions */}
          <div className="flex items-center gap-2.5 md:hidden">
            {loading ? null : user ? (
              <>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F766E]/15 text-xs font-bold text-[#0F766E]">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </div>
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#64748B] transition-colors hover:bg-[#F8FAFC]"
                >
                  লগআউট
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className={`rounded-lg px-2 py-1.5 text-sm transition-colors ${
                    isActive("/auth/login")
                      ? "bg-[#0F766E]/10 font-semibold text-[#0F766E]"
                      : "font-medium text-[#64748B] hover:text-[#0F766E]"
                  }`}
                >
                  লগইন
                </Link>
                <Link
                  href="/auth/register"
                  className={`rounded-xl px-3.5 py-2 text-sm font-semibold text-white transition-colors ${
                    isActive("/auth/register")
                      ? "bg-[#115E59] ring-2 ring-[#0F766E]/30 ring-offset-1"
                      : "bg-[#0F766E] hover:bg-[#115E59]"
                  }`}
                >
                  সাইন আপ
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Fixed Bottom Tab Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm md:hidden">
        <div className="mx-auto flex h-16 max-w-md items-center justify-around px-2">
          <Link
            href="/slot/booking"
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-1 text-xs transition-colors ${
              isActive("/slot/booking")
                ? "font-semibold text-[#0F766E]"
                : "font-medium text-[#64748B] hover:text-[#0F766E]"
            }`}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={isActive("/slot/booking") ? 2.2 : 1.8}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            <span>স্লট</span>
          </Link>

          {loading ? null : user ? (
            <>
              <Link
                href="/slot/create"
                className={`flex flex-1 flex-col items-center justify-center gap-1 py-1 text-xs font-semibold ${
                  isActive("/slot/create") ? "text-[#115E59]" : "text-[#0F766E]"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition-transform ${
                    isActive("/slot/create")
                      ? "bg-[#115E59] ring-2 ring-[#0F766E]/30 ring-offset-2"
                      : "bg-[#0F766E]"
                  }`}
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </span>
                <span>তৈরি করুন</span>
              </Link>

              <Link
                href="/slot/my-booking"
                className={`flex flex-1 flex-col items-center justify-center gap-1 py-1 text-xs transition-colors ${
                  isActive("/slot/my-booking")
                    ? "font-semibold text-[#0F766E]"
                    : "font-medium text-[#64748B] hover:text-[#0F766E]"
                }`}
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={isActive("/slot/my-booking") ? 2.2 : 1.8}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                  />
                </svg>
                <span>আমার কল</span>
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
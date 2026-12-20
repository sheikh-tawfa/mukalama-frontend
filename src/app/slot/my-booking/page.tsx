"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";

interface BookingItem {
  id: string;
  roomName: string;
  status: string;
  guest: { id: string; name: string; nativeLang: string; learningLang: string };
  slot: {
    id: string;
    language: string;
    level: string;
    startTime: string;
    endTime: string;
    host: { id: string; name: string; nativeLang: string; learningLang: string };
  };
}

const JOIN_WINDOW_MS = 10 * 60_000;

function formatLocalRange(startIso: string, endIso: string) {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const dateText = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(start);
  const timeFmt = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  return `${dateText} · ${timeFmt.format(start)} – ${timeFmt.format(end)}`;
}

export default function MyBookingsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }

    apiFetch<BookingItem[]>("/api/booking/my-bookings")
      .then((data) => setBookings(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "বুকিং লোড করা যায়নি")
      )
      .finally(() => setLoading(false));
  }, [authLoading, user, router]);

  if (authLoading || !user) return null;

  const upcoming = bookings.filter(
    (b) => new Date(b.slot.endTime).getTime() >= now
  );
  const past = bookings.filter((b) => new Date(b.slot.endTime).getTime() < now);

  function renderCard(b: BookingItem, isPast: boolean) {
    const isHost = b.slot.host.id === user!.id;
    const partner = isHost ? b.guest : b.slot.host;
    const opensAt = new Date(b.slot.startTime).getTime() - JOIN_WINDOW_MS;
    const canJoin = !isPast && now >= opensAt;

    return (
      <li
        key={b.id}
        className={`flex flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-4 shadow-sm transition-shadow ${
          canJoin
            ? "border-[#10B981]/50 ring-1 ring-[#10B981]/20"
            : "border-[#E2E8F0] hover:shadow-md"
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                {b.slot.language}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#F59E0B]/15 px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                {b.slot.level}
              </span>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                isHost
                  ? "bg-[#0F766E]/10 text-[#0F766E]"
                  : "bg-[#F1F5F9] text-[#64748B]"
              }`}
            >
              {isHost ? "হোস্ট" : "অতিথি"}
            </span>
          </div>

          <p className="text-base font-semibold text-[#0F172A]">
            {formatLocalRange(b.slot.startTime, b.slot.endTime)}
          </p>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/15 text-sm font-bold text-[#0F766E]">
              {(partner.name || "P").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#0F172A]">
                {partner.name}
              </p>
              <p className="text-xs text-[#64748B]">
                মাতৃভাষা: {partner.nativeLang}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-[#F1F5F9] pt-3">
          {isPast ? (
            <div className="flex items-center justify-center rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#64748B]">
              সেশন শেষ হয়েছে
            </div>
          ) : canJoin ? (
            <Link
              href={`/room/${b.id}`}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#059669] focus:outline-none focus:ring-2 focus:ring-[#10B981]/40 focus:ring-offset-2"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
              </span>
              কলে যুক্ত হন
            </Link>
          ) : (
            <div className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#64748B]">
              শুরুর ১০ মিনিট আগে চালু হবে
            </div>
          )}
        </div>
      </li>
    );
  }

  return (
    <main className="min-h-screen bg-[#F0FDFA] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            আমার বুকিং
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            আপনার আসন্ন এবং পূর্ববর্তী স্পিকিং সেশনসমূহ
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center text-sm text-[#64748B] shadow-sm">
            আপনার সেশনগুলো লোড হচ্ছে...
          </div>
        ) : (
          <>
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  আসন্ন
                </h2>
                <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#0F766E]/10 px-2 text-xs font-semibold text-[#0F766E]">
                  {upcoming.length}
                </span>
              </div>
              {upcoming.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#FFFFFF] p-8 text-center shadow-sm">
                  <p className="text-sm font-medium text-[#0F172A]">
                    এখনো কোনো আসন্ন সেশন নেই।
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    পরবর্তী অনুশীলনের জন্য উন্মুক্ত স্লটগুলো দেখুন এবং বুক করুন।
                  </p>
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((b) => renderCard(b, false))}
                </ul>
              )}
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[#64748B]">
                  পূর্ববর্তী
                </h2>
                <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#E2E8F0] px-2 text-xs font-semibold text-[#64748B]">
                  {past.length}
                </span>
              </div>
              {past.length === 0 ? (
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-center text-sm text-[#64748B] shadow-sm">
                  কোনো পূর্ববর্তী সেশন নেই।
                </div>
              ) : (
                <ul className="grid grid-cols-1 gap-3 opacity-80 md:grid-cols-2 lg:grid-cols-3">
                  {past.map((b) => renderCard(b, true))}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
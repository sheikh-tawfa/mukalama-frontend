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
        setError(err instanceof Error ? err.message : "Failed to load bookings")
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
        className="flex flex-wrap items-center justify-between gap-4 rounded border p-4"
      >
        <div>
          <p className="font-medium">
            {b.slot.language} · {b.slot.level}{" "}
            <span className="ml-2 rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              {isHost ? "Hosting" : "Guest"}
            </span>
          </p>
          <p className="text-sm text-gray-700">
            {formatLocalRange(b.slot.startTime, b.slot.endTime)}
          </p>
          <p className="text-xs text-gray-500">
            Partner: {partner.name} (Native: {partner.nativeLang})
          </p>
        </div>

        {isPast ? (
          <span className="text-xs text-gray-400">Ended</span>
        ) : canJoin ? (
          <Link
            href={`/room/${b.id}`}
            className="rounded bg-black px-4 py-2 text-sm text-white"
          >
            Join Call
          </Link>
        ) : (
          <span className="rounded bg-gray-100 px-3 py-1.5 text-xs text-gray-500">
            Opens 10 min before
          </span>
        )}
      </li>
    );
  }

  return (
    <main className="mx-auto max-w-3xl space-y-8 p-6">
      <h1 className="text-2xl font-semibold">My Bookings</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-gray-500">Loading your sessions...</p>
      ) : (
        <>
          <section className="space-y-3">
            <h2 className="text-lg font-medium">Upcoming</h2>
            {upcoming.length === 0 ? (
              <p className="rounded border p-4 text-sm text-gray-500">
                No upcoming sessions yet.
              </p>
            ) : (
              <ul className="space-y-3">
                {upcoming.map((b) => renderCard(b, false))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-gray-600">Past</h2>
            {past.length === 0 ? (
              <p className="rounded border p-4 text-sm text-gray-400">
                No past sessions.
              </p>
            ) : (
              <ul className="space-y-3 opacity-75">
                {past.map((b) => renderCard(b, true))}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  );
}
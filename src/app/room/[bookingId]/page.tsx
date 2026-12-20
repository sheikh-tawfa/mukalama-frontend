"use client";

import "@livekit/components-styles";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { LiveKitRoom, VideoConference } from "@livekit/components-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";

interface TokenResponse {
  token: string;
  url: string;
  roomName: string;
}

export default function VideoRoomPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [session, setSession] = useState<TokenResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/auth/login");
      return;
    }

    apiFetch<TokenResponse>(`/api/booking/${bookingId}/token`)
      .then((data) => setSession(data))
      .catch((err) =>
        setError(
          err instanceof Error
            ? err.message
            : "ভিডিও রুমে যুক্ত হওয়া যায়নি"
        )
      );
  }, [authLoading, user, bookingId, router]);

  if (error) {
    return (
      <main className="flex min-h-[calc(100vh-120px)] items-center justify-center bg-[#F0FDFA] px-4 py-8 md:min-h-[calc(100vh-64px)]">
        <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-[#0F172A]">
            সংযোগ স্থাপন করা যায়নি
          </h1>
          <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </p>
          <button
            onClick={() => router.push("/slot/my-booking")}
            className="mt-5 min-h-[44px] w-full rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 focus:ring-offset-2"
          >
           বুকিংয়ে ফিরে যান
          </button>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-[calc(100vh-120px)] items-center justify-center bg-[#F0FDFA] px-4 py-8 md:min-h-[calc(100vh-64px)]">
        <div className="w-full max-w-sm rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#0F766E]/20 border-t-[#0F766E]" />
          <p className="text-base font-semibold text-[#0F172A]">
            ভিডিও রুমে যুক্ত হচ্ছে...
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="h-[calc(100vh-120px)] w-full bg-[#0F172A] md:h-[calc(100vh-64px)]">
      <LiveKitRoom
        video
        audio
        token={session.token}
        serverUrl={session.url}
        data-lk-theme="default"
        style={{ height: "100%" }}
        onDisconnected={() => router.push("/slot/my-booking")}
      >
        <VideoConference />
      </LiveKitRoom>
    </div>
  );
}
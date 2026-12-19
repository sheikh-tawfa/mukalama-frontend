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
      router.replace("/login");
      return;
    }

    apiFetch<TokenResponse>(`/api/booking/${bookingId}/token`)
      .then((data) => setSession(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Could not join room")
      );
  }, [authLoading, user, bookingId, router]);

  if (error) {
    return (
      <main className="mx-auto max-w-md space-y-4 p-6 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => router.push("/slot/my-booking")}
          className="rounded border px-4 py-2 text-sm"
        >
          Back to My Bookings
        </button>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="p-6 text-center text-sm text-gray-500">
        Connecting to video room...
      </main>
    );
  }

  return (
    <div className="h-[calc(100vh-65px)] w-full">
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
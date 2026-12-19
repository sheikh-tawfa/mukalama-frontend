"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";
import { LANGUAGES, LEVELS } from "@/lib/constant";

export default function CreateSlotPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Intermediate");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [authLoading, user, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Parse as local time, then convert to UTC ISO strings
    const startLocal = new Date(`${date}T${startTime}`);
    const endLocal = new Date(`${date}T${endTime}`);

    if (Number.isNaN(startLocal.getTime()) || Number.isNaN(endLocal.getTime())) {
      setError("Please select a valid date and time.");
      return;
    }
    if (startLocal <= new Date()) {
      setError("Start time must be in the future.");
      return;
    }
    if (endLocal <= startLocal) {
      setError("End time must be after start time.");
      return;
    }

    setLoading(true);
    try {
      await apiFetch("/api/slot/create", {
        method: "POST",
        body: JSON.stringify({
          language,
          level,
          startTime: startLocal.toISOString(),
          endTime: endLocal.toISOString(),
        }),
      });

      setSuccess("Slot created! Redirecting to explore slots...");
      setTimeout(() => router.push("/slot/booking"), 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create slot");
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || !user) return null;

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-1 text-2xl font-semibold">Create Speaking Schedule</h1>
      <p className="mb-6 text-sm text-gray-500">
        Times are saved in UTC from your local timezone (
        {Intl.DateTimeFormat().resolvedOptions().timeZone}).
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded border px-3 py-2"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Level</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded border px-3 py-2"
          >
            {LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded border px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Start time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
              className="w-full rounded border px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">End time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
              className="w-full rounded border px-3 py-2"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-600">{success}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-black py-2 text-white disabled:opacity-50"
        >
          {loading ? "Creating..." : "Publish Slot"}
        </button>
      </form>
    </main>
  );
}
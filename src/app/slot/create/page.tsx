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
      setError("অনুগ্রহ করে সঠিক তারিখ ও সময় নির্বাচন করুন।");
      return;
    }
    if (startLocal <= new Date()) {
      setError("শুরুর সময় অবশ্যই ভবিষ্যতের হতে হবে।");
      return;
    }
    if (endLocal <= startLocal) {
      setError("শেষের সময় অবশ্যই শুরুর সময়ের পরে হতে হবে।");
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

      setSuccess("স্লট তৈরি হয়েছে! আপনাকে স্লট তালিকায় নিয়ে যাওয়া হচ্ছে...");
      setTimeout(() => router.push("/slot/booking"), 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "স্লট তৈরি করা যায়নি");
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || !user) return null;

  return (
    <main className="flex min-h-screen items-start justify-center bg-[#F0FDFA] px-4 py-8 sm:items-center">
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            স্পিকিং স্লট তৈরি করুন
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            আপনার স্থানীয় টাইমজোন (
            <span className="font-medium text-[#0F766E]">
              {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </span>
            ) অনুযায়ী সময় UTC-তে সংরক্ষিত হবে।
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="language"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                ভাষা
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="level"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                লেভেল
              </label>
              <select
                id="level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="date"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              তারিখ
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="startTime"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                শুরুর সময়
              </label>
              <input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              />
            </div>
            <div>
              <label
                htmlFor="endTime"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                শেষের সময়
              </label>
              <input
                id="endTime"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-2.5 text-sm font-medium text-[#065F46]">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 min-h-[48px] w-full rounded-xl bg-[#0F766E] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "তৈরি হচ্ছে..." : "স্লট প্রকাশ করুন"}
          </button>
        </form>
      </div>
    </main>
  );
}
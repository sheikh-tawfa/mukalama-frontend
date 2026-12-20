"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";
import { LANGUAGES, LEVELS } from "@/lib/constant";

interface Slot {
  id: string;
  language: string;
  level: string;
  startTime: string;
  endTime: string;
  host: {
    id: string;
    nativeLang: string;
    name: string;
    narningLang: string;
  };
}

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

function toLocalDateInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function toLocalTimeInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function ExploreSlotsPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [slots, setSlots] = useState<Slot[]>([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  console.log(slots);
  // Inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    language: "English",
    level: "Intermediate",
    date: "",
    startTime: "",
    endTime: "",
  });

  const fetchSlots = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (language) params.set("language", language);
      if (level) params.set("level", level);
      if (search.trim()) params.set("search", search.trim());

      const query = params.toString() ? `?${params.toString()}` : "";
      const data = await apiFetch<Slot[]>(`/api/slot/list${query}`);
      setSlots(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "স্লট লোড করা যায়নি");
    } finally {
      setLoading(false);
    }
  }, [language, level, search]);

  useEffect(() => {
    fetchSlots();
  }, [fetchSlots]);

  function startEdit(slot: Slot) {
    setEditingId(slot.id);
    setError("");
    setMessage("");
    setEditForm({
      language: slot.language,
      level: slot.level,
      date: toLocalDateInput(slot.startTime),
      startTime: toLocalTimeInput(slot.startTime),
      endTime: toLocalTimeInput(slot.endTime),
    });
  }

  async function handleSaveEdit(e: FormEvent, slotId: string) {
    e.preventDefault();
    setError("");
    setMessage("");

    const startLocal = new Date(`${editForm.date}T${editForm.startTime}`);
    const endLocal = new Date(`${editForm.date}T${editForm.endTime}`);

    if (endLocal <= startLocal) {
      setError("শেষের সময় অবশ্যই শুরুর সময়ের পরে হতে হবে।");
      return;
    }

    setActionId(slotId);
    try {
      const updated = await apiFetch<Slot>(`/api/slot/update/${slotId}`, {
        method: "PATCH",
        body: JSON.stringify({
          language: editForm.language,
          level: editForm.level,
          startTime: startLocal.toISOString(),
          endTime: endLocal.toISOString(),
        }),
      });
      setSlots((prev) =>
        prev.map((s) =>
          s.id === slotId ? { ...s, ...updated, host: updated.host ?? s.host } : s
        )
      );
      setEditingId(null);
      setMessage("স্লট আপডেট হয়েছে।");
    } catch (err) {
      setError(err instanceof Error ? err.message : "স্লট আপডেট করা যায়নি");
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(slotId: string) {
    if (!confirm("আপনি কি এই স্লটটি মুছে ফেলতে চান?")) return;

    setActionId(slotId);
    setError("");
    setMessage("");

    try {
      await apiFetch(`/api/slot/delete/${slotId}`, { method: "DELETE" });
      setSlots((prev) => prev.filter((slot) => slot.id !== slotId));
      setMessage("স্লট মুছে ফেলা হয়েছে।");
    } catch (err) {
      setError(err instanceof Error ? err.message : "স্লট মুছে ফেলা যায়নি");
    } finally {
      setActionId(null);
    }
  }

  async function handleBook(slotId: string) {
    if (!user) {
      router.push("/login");
      return;
    }

    setActionId(slotId);
    setError("");
    setMessage("");

    try {
      await apiFetch("/api/booking/create", {
        method: "POST",
        body: JSON.stringify({ slotId }),
      });

      setSlots((prev) => prev.filter((slot) => slot.id !== slotId));
      setMessage("সেশনটি সফলভাবে বুক হয়েছে!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "বুকিং ব্যর্থ হয়েছে");
    } finally {
      setActionId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#F0FDFA] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        {/* Header & Filters */}
        <div className="mb-6 space-y-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              স্পিকিং স্লটগুলো দেখুন
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              আপনার স্থানীয় টাইমজোন অনুযায়ী সময় দেখানো হচ্ছে (
              <span className="font-medium text-[#0F766E]">
                {Intl.DateTimeFormat().resolvedOptions().timeZone}
              </span>
              )
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 shadow-sm sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ভাষা, লেভেল বা হোস্টের নাম খুঁজুন..."
                className="w-full flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F766E] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              />

              <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2.5 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 sm:w-auto"
                >
                  <option value="">সব ভাষা</option>
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>

                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2.5 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 sm:w-auto"
                >
                  <option value="">সব লেভেল</option>
                  {LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback banners */}
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 rounded-xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-sm font-medium text-[#065F46]">
            {message}
          </div>
        )}

        {/* Slot list */}
        {loading ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center text-sm text-[#64748B] shadow-sm">
            উন্মুক্ত স্লটগুলো লোড হচ্ছে...
          </div>
        ) : slots.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#FFFFFF] p-10 text-center shadow-sm">
            <p className="text-base font-medium text-[#0F172A]">
              কোনো উন্মুক্ত স্লট পাওয়া যায়নি
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              ফিল্টার পরিবর্তন করে দেখুন অথবা শুরু করতে নতুন একটি স্লট তৈরি করুন।
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {slots.map((slot) => {
              const isOwnSlot = user?.id === slot?.host.id;
              const isEditing = editingId === slot.id;

              return (
                <li
                  key={slot.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  {isEditing ? (
                    <form
                      onSubmit={(e) => handleSaveEdit(e, slot.id)}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={editForm.language}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              language: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-2 text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                        >
                          {LANGUAGES.map((lang) => (
                            <option key={lang} value={lang}>
                              {lang}
                            </option>
                          ))}
                        </select>

                        <select
                          value={editForm.level}
                          onChange={(e) =>
                            setEditForm((p) => ({ ...p, level: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-2 text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                        >
                          {LEVELS.map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>

                      <input
                        type="date"
                        value={editForm.date}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, date: e.target.value }))
                        }
                        required
                        className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="time"
                          value={editForm.startTime}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              startTime: e.target.value,
                            }))
                          }
                          required
                          className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                        />
                        <input
                          type="time"
                          value={editForm.endTime}
                          onChange={(e) =>
                            setEditForm((p) => ({
                              ...p,
                              endTime: e.target.value,
                            }))
                          }
                          required
                          className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-base text-[#0F172A] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F8FAFC]"
                        >
                          বাতিল
                        </button>
                        <button
                          type="submit"
                          disabled={actionId === slot.id}
                          className="min-h-[40px] rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] disabled:opacity-60"
                        >
                          {actionId === slot.id ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                            {slot.language}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-[#F59E0B]/15 px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                            {slot.level}
                          </span>
                        </div>

                        <p className="text-base font-semibold text-[#0F172A]">
                          {formatLocalRange(slot.startTime, slot.endTime)}
                        </p>

                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/15 text-sm font-bold text-[#0F766E]">
                            {(slot?.host?.name || "H").charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#0F172A]">
                              {slot?.host?.name}
                            </p>
                            <p className="text-xs text-[#64748B]">
                              মাতৃভাষা: {slot.host.nativeLang}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#F1F5F9] pt-3">
                        {isOwnSlot ? (
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-medium text-[#64748B]">
                              আপনার স্লট
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => startEdit(slot)}
                                disabled={actionId === slot.id}
                                className="min-h-[40px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50"
                              >
                                এডিট
                              </button>
                              <button
                                onClick={() => handleDelete(slot.id)}
                                disabled={actionId === slot.id}
                                className="min-h-[40px] rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
                              >
                                {actionId === slot.id ? "মুছে ফেলা হচ্ছে..." : "মুছুন"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleBook(slot.id)}
                            disabled={actionId === slot.id}
                            className="min-h-[44px] w-full rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {actionId === slot.id ? "বুক হচ্ছে..." : "স্লট বুক করুন"}
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
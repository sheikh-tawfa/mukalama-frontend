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
    console.log(slots)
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
            setError(err instanceof Error ? err.message : "Failed to load slots");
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
            setError("End time must be after start time.");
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
            setMessage("Slot updated.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update slot");
        } finally {
            setActionId(null);
        }
    }

    async function handleDelete(slotId: string) {
        if (!confirm("Delete this slot?")) return;

        setActionId(slotId);
        setError("");
        setMessage("");

        try {
            await apiFetch(`/api/slot/delete/${slotId}`, { method: "DELETE" });
            setSlots((prev) => prev.filter((slot) => slot.id !== slotId));
            setMessage("Slot deleted.");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to delete slot");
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
            setMessage("Session booked successfully!");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Booking failed");
        } finally {
            setActionId(null);
        }
    }

    return (
        <main className="mx-auto max-w-3xl p-6">
            <div className="mb-6 space-y-4">
                <div>
                    <h1 className="text-2xl font-semibold">Explore Speaking Slots</h1>
                    <p className="text-sm text-gray-500">
                        Showing times in your local timezone (
                        {Intl.DateTimeFormat().resolvedOptions().timeZone})
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search language, level, or host..."
                        className="min-w-[220px] flex-1 rounded border px-3 py-2 text-sm"
                    />

                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="rounded border px-3 py-2 text-sm"
                    >
                        <option value="">All languages</option>
                        {LANGUAGES.map((lang) => (
                            <option key={lang} value={lang}>
                                {lang}
                            </option>
                        ))}
                    </select>

                    <select
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="rounded border px-3 py-2 text-sm"
                    >
                        <option value="">All levels</option>
                        {LEVELS.map((lvl) => (
                            <option key={lvl} value={lvl}>
                                {lvl}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
            {message && <p className="mb-4 text-sm text-green-600">{message}</p>}

            {loading ? (
                <p className="text-sm text-gray-500">Loading available slots...</p>
            ) : slots.length === 0 ? (
                <p className="rounded border p-6 text-center text-sm text-gray-500">
                    No open slots match your filters right now.
                </p>
            ) : (
                <ul className="space-y-3">
                    {slots.map((slot) => {
                        const isOwnSlot = user?.id === slot?.host.id
                        const isEditing = editingId === slot.id;

                        return (
                            <li key={slot.id} className="rounded border p-4">
                                {isEditing ? (
                                    <form
                                        onSubmit={(e) => handleSaveEdit(e, slot.id)}
                                        className="space-y-3"
                                    >
                                        <div className="grid grid-cols-2 gap-2">
                                            <select
                                                value={editForm.language}
                                                onChange={(e) =>
                                                    setEditForm((p) => ({ ...p, language: e.target.value }))
                                                }
                                                className="rounded border px-2 py-1.5 text-sm"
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
                                                className="rounded border px-2 py-1.5 text-sm"
                                            >
                                                {LEVELS.map((lvl) => (
                                                    <option key={lvl} value={lvl}>
                                                        {lvl}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2">
                                            <input
                                                type="date"
                                                value={editForm.date}
                                                onChange={(e) =>
                                                    setEditForm((p) => ({ ...p, date: e.target.value }))
                                                }
                                                required
                                                className="rounded border px-2 py-1.5 text-sm"
                                            />
                                            <input
                                                type="time"
                                                value={editForm.startTime}
                                                onChange={(e) =>
                                                    setEditForm((p) => ({ ...p, startTime: e.target.value }))
                                                }
                                                required
                                                className="rounded border px-2 py-1.5 text-sm"
                                            />
                                            <input
                                                type="time"
                                                value={editForm.endTime}
                                                onChange={(e) =>
                                                    setEditForm((p) => ({ ...p, endTime: e.target.value }))
                                                }
                                                required
                                                className="rounded border px-2 py-1.5 text-sm"
                                            />
                                        </div>

                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setEditingId(null)}
                                                className="rounded border px-3 py-1.5 text-xs"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={actionId === slot.id}
                                                className="rounded bg-black px-3 py-1.5 text-xs text-white disabled:opacity-50"
                                            >
                                                {actionId === slot.id ? "Saving..." : "Save"}
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <p className="font-medium">
                                                {slot.language} ·{" "}
                                                <span className="text-gray-600">{slot.level}</span>
                                            </p>
                                            <p className="text-sm text-gray-700">
                                                {formatLocalRange(slot.startTime, slot.endTime)}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Host: {slot?.host?.name} (Native: {slot.host.nativeLang})
                                            </p>
                                        </div>

                                        {isOwnSlot ? (
                                            <div className="flex items-center gap-2">
                                                <span className="rounded bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
                                                    Your slot
                                                </span>
                                                <button
                                                    onClick={() => startEdit(slot)}
                                                    disabled={actionId === slot.id}
                                                    className="rounded border px-3 py-1.5 text-xs hover:bg-gray-50 disabled:opacity-50"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(slot.id)}
                                                    disabled={actionId === slot.id}
                                                    className="rounded border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                >
                                                    {actionId === slot.id ? "Deleting..." : "Delete"}
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleBook(slot.id)}
                                                disabled={actionId === slot.id}
                                                className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-50"
                                            >
                                                {actionId === slot.id ? "Booking..." : "Book"}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    );
}
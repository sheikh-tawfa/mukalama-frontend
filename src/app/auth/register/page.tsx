"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, setToken } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";

export const LANGUAGES = [
  "English",
  "Arabic",
  "Bengali",
  "Spanish",
  "French",
  "German",
  "Japanese",
  "Hindi",
  "Urdu",
  "Chinese",
  "Korean",
  "Portuguese",
  "Russian",
  "Turkish",
  "Italian",
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    nativeLang: "Bengali",
    learningLang: "English",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, loading: authLoading, register } = useAuth();

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/slot/booking");
    }
  }, [authLoading, user, router]);

  function updateField(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const signedIn = await register(form);
      router.push(signedIn ? "/slot/booking" : "/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "রেজিস্ট্রেশন ব্যর্থ হয়েছে");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F0FDFA] px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            আপনার অ্যাকাউন্ট তৈরি করুন
          </h1>
          <p className="mt-1.5 text-sm text-[#64748B]">
            স্পিকিং সেশনে যুক্ত হন এবং মানুষের সাথে ইংরেজি অনুশীলন করুন
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              পূর্ণ নাম
            </label>
            <input
              id="name"
              type="text"
              placeholder="আপনার পূর্ণ নাম লিখুন"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              ইমেইল ঠিকানা
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              required
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              পাসওয়ার্ড
            </label>
            <input
              id="password"
              type="password"
              placeholder="একটি শক্তিশালী পাসওয়ার্ড দিন"
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
              required
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              ফোন নম্বর{" "}
              <span className="font-normal text-[#64748B]">(ঐচ্ছিক)</span>
            </label>
            <input
              id="phone"
              type="text"
              placeholder="+880 1XXX-XXXXXX"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="nativeLang"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                মাতৃভাষা
              </label>
              <select
                id="nativeLang"
                value={form.nativeLang}
                onChange={(e) => updateField("nativeLang", e.target.value)}
                required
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
                htmlFor="learningLang"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                অনুশীলনের ভাষা
              </label>
              <select
                id="learningLang"
                value={form.learningLang}
                onChange={(e) => updateField("learningLang", e.target.value)}
                required
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 min-h-[48px] w-full rounded-xl bg-[#0F766E] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "অ্যাকাউন্ট তৈরি হচ্ছে..." : "রেজিস্টার করুন"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#64748B]">
          আগে থেকেই অ্যাকাউন্ট আছে?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline"
          >
            লগইন করুন
          </Link>
        </p>
      </div>
    </main>
  );
}
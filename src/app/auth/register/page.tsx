"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, setToken } from "@/lib/api";
import { useAuth } from "@/lib/AuthProvider";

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
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-semibold">Create your account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          required
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          required
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => updateField("password", e.target.value)}
          required
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="text"
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="text"
          placeholder="Native language (e.g. Bengali)"
          value={form.nativeLang}
          onChange={(e) => updateField("nativeLang", e.target.value)}
          required
          className="w-full rounded border px-3 py-2"
        />
        <input
          type="text"
          placeholder="Language you want to practice (e.g. English)"
          value={form.learningLang}
          onChange={(e) => updateField("learningLang", e.target.value)}
          required
          className="w-full rounded border px-3 py-2"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-black py-2 text-white disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
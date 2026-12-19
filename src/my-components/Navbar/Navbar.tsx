"use client";

import { useAuth } from "@/lib/AuthProvider";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function Navbar() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/auth/login");
  }
// console.log(user)
  return (
    <nav className="flex items-center justify-between border-b px-6 py-4">
      <Link href="/" className="text-lg font-semibold">
        Mukalama
      </Link>

      <div className="flex items-center gap-4 text-sm">
        <Link href="/slot/booking">Explore Slots</Link>

        

        {loading ? null : user ? (
          <>
            <Link href="/slot/create">Create Slot</Link>
            <Link href="/slot/my-booking">My Bookings</Link>
            <span className="font-medium">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="rounded border px-3 py-1 hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login">Log in</Link>
            <Link href="/auth/register" className="rounded bg-black px-3 py-1 text-white">
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
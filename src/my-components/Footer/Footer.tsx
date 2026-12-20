import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] pb-20 md:pb-0">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-[#0F766E]"
            >
              مكالمة
            </Link>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#64748B]">
              সরাসরি ১-অন-১ ভিডিও কলের মাধ্যমে স্পোকেন ইংলিশ অনুশীলনের একটি শালীন
              ও সহায়ক প্ল্যাটফর্ম। মাদরাসা শিক্ষার্থীসহ সকল ইংরেজি ভাষা
              শিক্ষার্থীর জন্য তৈরি।
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">অনুশীলন</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/slot/booking"
                  className="text-[#64748B] transition-colors hover:text-[#0F766E]"
                >
                  স্লট দেখুন
                </Link>
              </li>
              <li>
                <Link
                  href="/slot/create"
                  className="text-[#64748B] transition-colors hover:text-[#0F766E]"
                >
                  নতুন স্লট তৈরি করুন
                </Link>
              </li>
              <li>
                <Link
                  href="/slot/my-booking"
                  className="text-[#64748B] transition-colors hover:text-[#0F766E]"
                >
                  আমার বুকিং
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#0F172A]">অ্যাকাউন্ট</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/auth/login"
                  className="text-[#64748B] transition-colors hover:text-[#0F766E]"
                >
                  লগইন করুন
                </Link>
              </li>
              <li>
                <Link
                  href="/auth/register"
                  className="text-[#64748B] transition-colors hover:text-[#0F766E]"
                >
                  অ্যাকাউন্ট তৈরি করুন
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#F1F5F9] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>© {year} Mukalama। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>সত্যিকারের কথোপকথন। সত্যিকারের আত্মবিশ্বাস।</p>
        </div>
      </div>
    </footer>
  );
}
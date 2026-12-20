import Link from "next/link";

const STEPS = [
  {
    step: "০১",
    title: "অ্যাকাউন্ট তৈরি করুন",
    description:
      "আপনার মাতৃভাষা এবং যে ভাষাটি অনুশীলন করতে চান তা নির্বাচন করে কয়েক সেকেন্ডেই সাইন আপ করুন।",
  },
  {
    step: "০২",
    title: "স্লট তৈরি বা বুক করুন",
    description:
      "আপনার পড়ার রুটিন অনুযায়ী সুবিধাজনক সময় বেছে নিন, অথবা অন্যদের যুক্ত হওয়ার জন্য নিজেই একটি স্লট তৈরি করুন।",
  },
  {
    step: "০৩",
    title: "লাইভ ভিডিও কলে যুক্ত হন",
    description:
      "সেশন শুরু হওয়ার ১০ মিনিট আগে 'Join' বাটনটি চালু হবে। কলে যুক্ত হয়ে স্বাভাবিকভাবে কথা বলুন এবং আত্মবিশ্বাস বাড়ান।",
  },
];

const REASONS = [
  {
 title: "সত্যিকারের মানুষের ছোঁয়া — AI-এর চেয়েও ভালো",
    description:
      "একজন বাস্তব কথোপকথন সঙ্গীর বিকল্প AI হতে পারে না। সরাসরি মানুষের সাথে কথা বললে আত্মবিশ্বাস, স্বাভাবিক উচ্চারণ এবং শোনার দক্ষতা দ্রুত তৈরি হয়।",
   
    icon: (
      <svg
        className="h-6 w-6 text-[#0F766E]"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        />
      </svg>
    ),
  },
  {
  title: "মাদরাসা শিক্ষার্থীদের কথা ভেবে তৈরি",
    description:
      "সকল শিক্ষার্থীর পাশাপাশি বিশেষ করে মাদরাসা শিক্ষার্থীদের ইংরেজি বলার আত্মবিশ্বাস গড়ে তুলতে একটি শালীন ও সহায়ক প্ল্যাটফর্ম।",
    icon: (
      <svg
        className="h-6 w-6 text-[#0F766E]"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
        />
      </svg>
    ),
  },
  {
   title: "ভয় ও সংকোচমুক্ত অনুশীলন",
    description:
      "এখানে সবাই শিখতে এসেছে। ভুল হতেই পারে—একে অপরকে আন্তরিকভাবে সহযোগিতা করে ক্লাসরুমের চাপ বা ভয় ছাড়াই কথা বলুন।",
    icon: (
      <svg
        className="h-6 w-6 text-[#0F766E]"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
        />
      </svg>
    ),
  },
  {
   title: "সুবিধাজনক ও টাইমজোন-সচেতন সময়সূচি",
    description:
      "সব স্লট স্বয়ংক্রিয়ভাবে আপনার স্থানীয় সময় অনুযায়ী দেখায়, তাই ক্লাসের আগে, মাগরিবের পরে বা ছুটির দিনে সহজেই অনুশীলন করতে পারবেন।",
    icon: (
      <svg
        className="h-6 w-6 text-[#0F766E]"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F0FDFA] pb-20 md:pb-12">
      {/* 1. Hero / Banner */}
      <section className="px-4 pt-10 pb-12 sm:px-6 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-4xl text-center">
         <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/15 px-3.5 py-1 text-xs font-semibold text-[#B45309]">
  মাদরাসা শিক্ষার্থীসহ সকল ইংরেজি ভাষা শিক্ষার্থীর জন্য তৈরি
</span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-tight">
  সত্যিকারের মানুষের সাথে{" "}
  <span className="text-[#0F766E]">স্পোকেন ইংলিশ</span> অনুশীলন করুন
</h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
  একটি স্পিকিং স্লট তৈরি করুন, অন্যের সময় বুক করুন এবং বন্ধুত্বপূর্ণ ১-অন-১
  ভিডিও কলে যুক্ত হন। সহজ, শালীন এবং জড়তা কাটিয়ে আত্মবিশ্বাস বাড়ানোর জন্য
  তৈরি।
</p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/auth/register"
              className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F766E] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/40 focus:ring-offset-2"
            >
              বিনামূল্যে শুরু করুন
            </Link>
            <Link
              href="/slot/booking"
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#0F172A] shadow-sm transition-colors hover:bg-[#F8FAFC]"
            >
             উন্মুক্ত স্লটগুলো দেখুন
            </Link>
          </div>

          <p className="mt-4 text-sm text-[#64748B]">
            আগে থেকেই অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline"
            >
             লগইন করুন
            </Link>
          </p>
        </div>
      </section>

      {/* 2. How It Works */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              যেভাবে কাজ করে
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] sm:text-base">
             মাত্র তিনটি সহজ ধাপে আপনার প্রথম সরাসরি কথোপকথন শুরু করুন
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E]/10 text-sm font-bold text-[#0F766E]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Use Mukalama */}
      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              কেন Mukalama-তে অনুশীলন করবেন?
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B] sm:text-base">
             প্রকৃত সাবলীলতা আসে সরাসরি মানুষের সাথে কথা বলার মাধ্যমেই
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <div
                key={reason.title}
                className="flex gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/10">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0F172A]">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Card */}
      <section className="px-4 pt-6 pb-8 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#0F766E] px-6 py-10 text-center shadow-sm sm:px-12 sm:py-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
           আপনার প্রথম স্পিকিং সেশনের জন্য প্রস্তুত?
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-teal-100 sm:text-base">
          আজই অন্য শিক্ষার্থীদের সাথে যুক্ত হন। এক মিনিটেরও কম সময়ে স্লট তৈরি বা বুক
  করুন।
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/auth/register"
              className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#0F766E] transition-colors hover:bg-[#F0FDFA]"
            >
              ফ্রি অ্যাকাউন্ট তৈরি করুন
            </Link>
            <Link
              href="/auth/login"
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              লগইন করুন
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
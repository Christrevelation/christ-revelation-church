import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found on Christ Revelation Church.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="w-full min-h-screen bg-[#0c0c0c] text-white flex flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-open-sauce text-xs font-semibold uppercase tracking-[0.25em] text-white/50 mb-4">
        404 • Page Not Found
      </p>
      <h1 className="font-open-sauce text-4xl sm:text-6xl font-medium tracking-tight mb-6 max-w-2xl">
        We couldn&apos;t find the page you&apos;re looking for.
      </h1>
      <p className="font-open-sauce text-base sm:text-lg text-white/70 font-light max-w-lg mb-10 leading-relaxed">
        The link may have moved or no longer exists. Explore our church services, sermons, upcoming events, or reach out to our team.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 font-open-sauce text-sm font-medium">
        <Link
          href="/"
          className="px-7 py-3.5 bg-white text-[#0c0c0c] hover:bg-white/90 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/sermons"
          className="px-7 py-3.5 border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
        >
          Watch Sermons
        </Link>
        <Link
          href="/events"
          className="px-7 py-3.5 border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
        >
          Upcoming Events
        </Link>
        <Link
          href="/contacts"
          className="px-7 py-3.5 border border-white/25 text-white hover:bg-white hover:text-[#0c0c0c] transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}

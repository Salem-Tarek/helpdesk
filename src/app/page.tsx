
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm sm:p-14">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
          HD
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
          Customer Support Platform
        </p>

        <h1 className="mb-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Welcome to HelpDesk
        </h1>

        <p className="mx-auto mb-8 max-w-lg leading-7 text-slate-500">
          Manage customer requests, track support tickets,
          and keep your team connected in one place.
        </p>

        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-7 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Get Started
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </Link>

        <p className="mt-8 text-sm text-slate-400">
          Simple support. Better experiences.
        </p>
      </div>
    </main>
  );
}

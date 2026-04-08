export default function Home() {

  return (

    <div className="space-y-14">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-white to-indigo-100 opacity-90" />
        <div className="relative px-6 py-16 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
              InfluConnect • Brand & creator marketplace
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
              The Ultimate Platform for Brands & Influencers
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Brands discover creators. Influencers land paid collaborations — all in one place.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/dashboard"
                className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition sm:w-auto"
              >
                I&apos;m a Brand
              </a>
              <a
                href="/campaigns"
                className="inline-flex w-full items-center justify-center rounded-xl border border-black/10 bg-white/70 px-6 py-3 text-sm font-medium text-slate-900 shadow-sm hover:bg-white transition sm:w-auto"
              >
                I&apos;m an Influencer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL SECTION */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-black/5 bg-white/70 p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              B
            </span>
            <h2 className="text-xl font-semibold text-slate-900">For Brands</h2>
          </div>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Find influencers
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Launch campaigns
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Track performance
            </li>
          </ul>
          <a
            href="/dashboard"
            className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition sm:w-auto"
          >
            Create Campaign
          </a>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/70 p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              I
            </span>
            <h2 className="text-xl font-semibold text-slate-900">For Influencers</h2>
          </div>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-sky-100 text-sky-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Discover campaigns
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-sky-100 text-sky-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Apply instantly
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 h-5 w-5 rounded-full bg-sky-100 text-sky-700 grid place-items-center text-xs font-semibold">
                ✓
              </span>
              Earn collaborations
            </li>
          </ul>
          <a
            href="/campaigns"
            className="mt-7 inline-flex w-full items-center justify-center rounded-2xl border border-black/10 bg-white/70 px-5 py-3 text-sm font-medium text-slate-900 shadow-sm hover:bg-white transition sm:w-auto"
          >
            Browse Campaigns
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            S
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">Smart Matching</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Quickly connect brands with creators based on niche, fit, and campaign goals.
          </p>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            C
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">Easy Campaign Management</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Create campaigns, review applicants, and keep everything organized in a clean dashboard.
          </p>
        </div>

        <div className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm hover:shadow-md transition">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            R
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">Real-time Collaboration</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Keep conversations and next steps moving with a streamlined collaboration flow.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm">
          <p className="text-3xl font-semibold tracking-tight text-slate-900">100+</p>
          <p className="mt-1 text-sm text-slate-600">Influencers</p>
        </div>
        <div className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm">
          <p className="text-3xl font-semibold tracking-tight text-slate-900">50+</p>
          <p className="mt-1 text-sm text-slate-600">Campaigns</p>
        </div>
        <div className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm">
          <p className="text-3xl font-semibold tracking-tight text-slate-900">10+</p>
          <p className="mt-1 text-sm text-slate-600">Brands</p>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl border border-black/5 bg-white/70 p-10 shadow-sm">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Start your journey today
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Start with a demo login and explore campaigns, influencers, and the dashboard.
            </p>
          </div>
          <a
            href="/login"
            className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition sm:w-auto"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>

  );
}
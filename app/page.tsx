// app/nimbuspay/page.tsx
"use client";

import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function NimbusPayPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-8 sm:pt-24 lg:px-0">
        {/* HERO */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              NimbusPay
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Modern payments for products that are growing fast.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200/80 sm:text-base">
              Subscriptions, invoices, and payouts in one simple API and
              dashboard—without legacy bank pain or black-box statements.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 shadow-lg shadow-cyan-400/30 transition hover:bg-cyan-300">
                Get started in minutes
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-3 text-sm font-medium text-slate-50/90 hover:bg-slate-900">
                View API docs
              </button>
            </div>
          </div>

          {/* Card visual */}
          <motion.div
            className="relative hidden min-h-[260px] md:block"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
          >
            <div className="absolute inset-0 rounded-3xl bg-cyan-400/15 blur-3xl" />
            <div className="relative h-64 w-full max-w-sm rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-[0_22px_60px_rgba(15,23,42,0.9)]">
              <div className="flex items-center justify-between">
                <span className="h-2 w-16 rounded-full bg-slate-700" />
                <span className="h-6 w-10 rounded-full bg-cyan-400/90" />
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-24 rounded-2xl bg-gradient-to-tr from-cyan-400/20 via-cyan-300/10 to-emerald-300/20" />
                <div className="flex justify-between text-xs text-slate-300">
                  <span>MRR</span>
                  <span className="font-semibold text-cyan-300">$128,420</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Active subscriptions</span>
                  <span className="font-semibold text-emerald-300">4,392</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-slate-400">
                Clear payout schedules. No more mystery delays or missing funds.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* TRUST / COMPLIANCE */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6"
        >
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Built for modern fintech teams
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            {[
              "PCI-compliant by design",
              "Global-ready from day one",
              "Active fraud monitoring",
              "Readable payout statements",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-xs">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span className="text-slate-200/80">{item}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FEATURES */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Everything you need to charge, track, and get paid.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              title="Subscriptions that don’t break"
              body="Upgrade, downgrade, pause, or cancel without patching together billing hacks."
            />
            <FeatureCard
              title="Invoices that get paid faster"
              body="Send branded invoices with smart reminders and clean payment links."
            />
            <FeatureCard
              title="Clear payout schedules"
              body="Know exactly when funds hit your account, with no surprise holds."
            />
          </div>
        </motion.section>

        {/* FOR FOUNDERS & FINANCE */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid gap-8 md:grid-cols-2"
        >
          <div className="space-y-3">
            <h3 className="text-lg font-semibold sm:text-xl">For founders</h3>
            <p className="text-sm text-slate-200/80 sm:text-base">
              A clean dashboard with the right metrics, not twenty competing
              graphs. See revenue, churn, and active customers at a glance.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold sm:text-xl">
              For finance teams
            </h3>
            <p className="text-sm text-slate-200/80 sm:text-base">
              Exportable reports, reconciliation that doesn’t require a PhD,
              and statements that match what actually happened.
            </p>
          </div>
        </motion.section>

        {/* PRICING PREVIEW */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Pricing that scales with you.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <PricingCard
              name="Starter"
              detail="For early-stage products"
              rate="0.9% + $0.20"
            />
            <PricingCard
              name="Growth"
              detail="For scaling teams"
              rate="0.7% + $0.15"
              highlighted
            />
            <PricingCard
              name="Scale"
              detail="For larger platforms"
              rate="Let’s talk"
            />
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 text-center shadow-[0_18px_50px_rgba(15,23,42,0.9)]"
        >
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Let’s make your payments feel as modern as your product.
          </h2>
          <p className="mt-3 text-sm text-slate-200/80 sm:text-base">
            Ship faster, charge with confidence, and spend less time reconciling
            mysterious payouts.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 shadow-md shadow-cyan-400/30 transition hover:bg-cyan-300">
              Talk to sales
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-3 text-sm font-medium text-slate-50/90 hover:bg-slate-900">
              View developer docs
            </button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <h3 className="text-sm font-semibold sm:text-base">{title}</h3>
      <p className="mt-2 text-xs text-slate-200/80 sm:text-sm">{body}</p>
    </div>
  );
}

function PricingCard({
  name,
  detail,
  rate,
  highlighted,
}: {
  name: string;
  detail: string;
  rate: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border bg-slate-900/70 p-5 ${
        highlighted
          ? "border-cyan-400/70 shadow-[0_18px_40px_rgba(34,211,238,0.25)]"
          : "border-slate-800"
      }`}
    >
      <h3 className="text-sm font-semibold sm:text-base">{name}</h3>
      <p className="mt-1 text-xs text-slate-400">{detail}</p>
      <p className="mt-4 text-lg font-semibold text-cyan-300">{rate}</p>
      <p className="mt-2 text-[11px] text-slate-400">
        No minimums. No setup fees. Simple, transparent pricing.
      </p>
    </div>
  );
}
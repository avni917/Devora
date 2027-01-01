
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const features = [
  {
    icon: "badge",
    title: "Digital Device Passport",
    description:
      "Keep device details, ownership information and repair records together in one place.",
    type: "md:col-span-7",
    content: (
      <div className="grid gap-4 rounded border border-[#C4C7C7] bg-[#F5F3F3] p-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2 border border-[#C4C7C7] bg-white p-4">
          <span className="font-mono text-xs text-[#444748]">DEVICE RECORD</span>
          <strong>Workstation Pro 14</strong>
          <span className="text-sm text-[#444748]">Serial: DV-9021-X</span>
          <span className="text-sm text-[#444748]">Purchased: Mar 2025</span>
        </div>
        <div className="flex flex-col gap-2 border border-[#C4C7C7] bg-white p-4">
          <span className="font-mono text-xs text-[#444748]">REPAIR HISTORY</span>
          <span className="text-sm">Battery Replacement — Jan 2026</span>
          <span className="text-sm text-[#444748]">Display Check — Oct 2025</span>
        </div>
      </div>
    ),
  },
  {
    icon: "folder_open",
    title: "Warranty and Document Vault",
    description:
      "Store invoices and warranty documents while keeping track of expiry dates.",
    type: "md:col-span-5",
    content: (
      <div className="flex flex-col gap-3 rounded border border-[#C4C7C7] bg-[#F5F3F3] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border border-[#C4C7C7] bg-white p-3">
          <span className="text-sm">▤ Purchase_Invoice.pdf</span>
          <span className="border border-[#C4C7C7] bg-[#EFEDED] px-2 py-1 font-mono text-xs">
            Active Warranty
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border border-[#C4C7C7] bg-white p-3">
          <span className="text-sm">▤ Extended_Coverage.pdf</span>
          <span className="font-mono text-xs text-[#444748]">Exp: 12/2027</span>
        </div>
      </div>
    ),
  },
  {
    icon: "smart_toy",
    title: "AI Repair Assistant",
    description:
      "Understand possible device issues and receive preliminary troubleshooting guidance.",
    type: "md:col-span-5",
    content: (
      <div className="flex flex-col gap-3 rounded border border-[#C4C7C7] bg-[#F5F3F3] p-4">
        <div className="max-w-[85%] self-end border border-[#C4C7C7] bg-[#E9E8E7] p-3 text-sm">
          Laptop fan runs loudly on idle.
        </div>
        <div className="max-w-[95%] self-start border border-[#C4C7C7] bg-white p-3">
          <span className="mb-2 block font-mono text-xs text-[#444748]">
            AI ASSISTANT
          </span>
          <p className="text-sm leading-6">
            Check vent airflow and background CPU processes before scheduling a
            thermal cleaning.
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: "storefront",
    title: "Repair Service Discovery",
    description:
      "Discover technicians and repair shops based on your device needs and location.",
    type: "md:col-span-7",
    content: (
      <div className="flex flex-col gap-4 rounded border border-[#C4C7C7] bg-[#F5F3F3] p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-[#C4C7C7] bg-white p-3 text-sm text-[#444748]">
            ⚲ Screen or battery repair...
          </div>
          <div className="border border-[#C4C7C7] bg-white p-3 text-sm text-[#444748]">
            ◉ Downtown, 5 km
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-[#C4C7C7] bg-white p-3">
            <strong className="text-sm">Metro Tech Repair</strong>
            <p className="mt-2 text-xs text-[#444748]">
              Laptops • Smartphones • 1.2 km
            </p>
          </div>
          <div className="border border-[#C4C7C7] bg-white p-3">
            <strong className="text-sm">Precision Hardware Lab</strong>
            <p className="mt-2 text-xs text-[#444748]">
              Diagnostics • Board Repair • 2.4 km
            </p>
          </div>
        </div>
      </div>
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Register",
    description: "Create your Devora account.",
  },
  {
    number: "02",
    title: "Add or Set Up",
    description:
      "For owners, register your devices. For technicians, create your service profile.",
  },
  {
    number: "03",
    title: "Manage",
    description:
      "Organise device records, warranties, services and repair requests.",
  },
  {
    number: "04",
    title: "Maintain",
    description:
      "Keep device information and repair activities updated over time.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Explore Devora */}
        <section
          id="features"
          className="scroll-mt-20 border-b border-[#C4C7C7] bg-[#F5F3F3]"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-0">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Everything your devices need, in one place.
              </h2>
              <p className="text-base leading-7 text-[#444748] sm:text-lg">
                From tracking warranties to finding repair services, Devora
                helps you manage every stage of device ownership.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className={`${feature.type} flex h-full flex-col justify-between gap-7 rounded-md border border-[#C4C7C7] bg-white p-5 sm:p-7`}
                >
                  <header className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="material-symbols-outlined text-xl"
                        aria-hidden="true"
                      >
                        {feature.icon}
                      </span>
                      <h3 className="text-xl font-semibold">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-6 text-[#444748]">
                      {feature.description}
                    </p>
                  </header>
                  {feature.content}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Two User Experiences */}
        <section
          id="experiences"
          className="scroll-mt-20 border-b border-[#C4C7C7] bg-[#FBF9F9]"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-0">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                One Platform. Two Experiences.
              </h2>
              <p className="text-base leading-7 text-[#444748] sm:text-lg">
                Whether you're managing your personal devices or offering
                repair services, Devora brings both sides of the repair
                ecosystem together.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
              {/* Device Owners */}
              <article className="flex h-full flex-col justify-between gap-8 rounded-md border border-[#C4C7C7] bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-7">
                  <div className="flex min-h-[180px] flex-col justify-between border border-[#C4C7C7] bg-[#EFEDED] p-4">
                    <div className="flex items-center justify-between border-b border-[#C4C7C7] pb-3">
                      <span className="font-mono text-xs text-[#444748]">
                        [ Owner Dashboard Preview ]
                      </span>
                      <span className="material-symbols-outlined">person</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 py-4">
                      {[1, 2, 3].map((item) => (
                        <div
                          key={item}
                          className="h-12 border border-[#C4C7C7] bg-white"
                        />
                      ))}
                    </div>
                    <div className="h-8 border border-[#C4C7C7] bg-white" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold">
                      For Device Owners
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#444748]">
                      Manage your devices, track warranties, maintain repair
                      history and discover reliable repair services.
                    </p>
                  </div>

                  <ul className="flex flex-col gap-3 text-sm">
                    {[
                      "Manage multiple devices.",
                      "Track warranties and documents.",
                      "Get AI troubleshooting guidance.",
                      "Discover repair providers.",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-lg">
                          check_box_outline_blank
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/login"
                  className="inline-flex min-h-10 w-fit items-center justify-center border border-[#747878] px-5 py-2 text-sm font-semibold transition-colors hover:bg-[#F5F3F3]"
                >
                  Explore Owner Experience
                </Link>
              </article>

              {/* Technicians */}
              <article className="flex h-full flex-col justify-between gap-8 rounded-md border border-[#C4C7C7] bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-7">
                  <div className="flex min-h-[180px] flex-col justify-between border border-[#C4C7C7] bg-[#EFEDED] p-4">
                    <div className="flex items-center justify-between border-b border-[#C4C7C7] pb-3">
                      <span className="font-mono text-xs text-[#444748]">
                        [ Technician Dashboard Preview ]
                      </span>
                      <span className="material-symbols-outlined">
                        engineering
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 py-4">
                      <div className="h-8 border border-[#C4C7C7] bg-white" />
                      <div className="h-8 border border-[#C4C7C7] bg-white" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-6 border border-[#C4C7C7] bg-white" />
                      <div className="h-6 border border-[#C4C7C7] bg-white" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold">For Technicians</h3>
                    <p className="mt-3 text-sm leading-6 text-[#444748]">
                      Create your service profile, showcase repair services
                      and manage customer repair enquiries.
                    </p>
                  </div>

                  <ul className="flex flex-col gap-3 text-sm">
                    {[
                      "Create a technician or repair shop profile.",
                      "Showcase services offered.",
                      "Receive repair enquiries.",
                      "Manage repair requests and updates.",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-lg">
                          check_box_outline_blank
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/login"
                  className="inline-flex min-h-10 w-fit items-center justify-center border border-[#747878] px-5 py-2 text-sm font-semibold transition-colors hover:bg-[#F5F3F3]"
                >
                  Explore Technician Experience
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* 4. How Devora Works */}
        <section
          id="how-it-works"
          className="border-b border-[#C4C7C7] bg-[#F5F3F3]"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-0">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Getting Started Is Simple.
            </h2>

            <div className="relative grid grid-cols-1 gap-5 md:grid-cols-4">
              <div className="absolute left-10 right-10 top-[34px] hidden h-px bg-[#C4C7C7] md:block" />

              {steps.map((step) => (
                <article
                  key={step.number}
                  className="relative z-10 flex flex-col gap-5 rounded-md border border-[#C4C7C7] bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] font-mono text-xs text-white">
                      {step.number}
                    </span>
                    {step.number !== "04" && (
                      <span className="material-symbols-outlined hidden text-lg text-[#444748] md:block">
                        arrow_forward
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-sm leading-6 text-[#444748]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. About Devora */}
        <section
          id="about"
          className="scroll-mt-20 border-b border-[#C4C7C7] bg-[#FBF9F9]"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:grid-cols-2 lg:px-0">
            {/* Ecosystem diagram */}
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-8 rounded-md border border-[#C4C7C7] bg-[#EFEDED] p-6 sm:p-10">
              <span className="font-mono text-xs text-[#444748]">
                [ Connected Device Ecosystem Diagram ]
              </span>
              <div className="grid w-full grid-cols-3 items-center gap-3">
                {[
                  { icon: "person", label: "Owners" },
                  { icon: "hub", label: "Devora" },
                  { icon: "build", label: "Technicians" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-3 border border-[#C4C7C7] bg-white p-3 sm:p-5"
                  >
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                    <span className="text-xs font-semibold sm:text-sm">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* About text */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Making Device Ownership Simpler and Smarter.
              </h2>

              <p className="text-base leading-7 text-[#444748]">
                Device information, warranties and repair records are often
                scattered across invoices, emails and service centres. Devora
                aims to bring these details together in one accessible
                platform, helping people make more informed decisions about
                maintaining their devices.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  { icon: "layers", text: "Brand-independent platform." },
                  {
                    icon: "inventory_2",
                    text: "Centralised device information.",
                  },
                  {
                    icon: "handshake",
                    text: "Better connection between owners and repair providers.",
                  },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 border border-[#C4C7C7] bg-[#F5F3F3] p-3 text-sm"
                  >
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Final CTA */}
        <section
          id="cta"
          className="border-b border-[#C4C7C7] bg-[#E9E8E7]"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-5 py-16 text-center sm:px-8 md:px-12 md:py-24 lg:px-0">
            <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
              Take Control of Your Device Journey.
            </h2>

            <p className="max-w-xl text-base leading-7 text-[#444748]">
              Start organising your devices, tracking warranties and finding
              the right repair support with Devora.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex min-h-10 items-center justify-center border border-[#111111] bg-[#111111] px-6 py-3 text-sm font-semibold !text-white hover:bg-[#262626]"
              >
                Get Started
              </Link>

              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#E5E2E2] px-6 py-3 text-sm font-medium text-[#737373] opacity-70"
              >
                <span className="material-symbols-outlined text-lg">
                  download
                </span>
                Android App Coming Soon
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
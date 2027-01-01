
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#FBF9F9] px-5 py-16 sm:px-8 md:py-24 lg:px-20">

      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-2 lg:gap-16">

        {/* Left: Hero Content */}
        <div className="max-w-2xl">

          <div className="inline-block border border-gray-300 bg-gray-100/80 px-3.5 py-1.5 rounded-md text-xs font-medium tracking-widest text-gray-600 uppercase">
            A SMARTER WAY TO MANAGE YOUR DEVICES
        </div>

          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-[#1B1C1C] sm:text-5xl lg:text-6xl">
            Your Devices.
            <br />
            Your Records.
            <br />
            <span className="text-[#737373]">Your Control.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#666666] sm:text-lg">
            Devora brings your device details, warranties, repair history
            and service discovery together in one place. Take control of
            your device ownership journey.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <Link
              href="/login"
              className="rounded-md bg-[#111111] px-7 py-3.5 text-sm font-semibold !text-white transition-colors hover:bg-[#333333]"
            >
              Get Started
            </Link>

            <a
              href="#features"
              className="rounded-md border border-[#D8D5D5] px-7 py-3.5 text-sm font-semibold text-[#1B1C1C] transition-colors hover:bg-[#F0EEEE]"
            >
              Explore Features
            </a>

          </div>

          <p className="mt-5 text-xs text-[#888888]">
            Devora for Android — Coming soon
          </p>

        </div>

        <div className="transition-transform duration-300 ease-out hover:scale-105">
        {/* Right: Dashboard Preview */}
        <div className="relative mx-auto w-full max-w-[650px] py-10 lg:py-16">

        {/* Desktop Dashboard */}
        <div className="relative z-10 w-[88%] overflow-hidden rounded-xl border border-[#E5E2E2] bg-white shadow-xl">
            <Image
            src="/images/desktop-preview.png"
            alt="Devora desktop dashboard preview"
            width={1200}
            height={800}
            priority
            className="h-auto w-full object-contain"
            />
        </div>
        {/* Android Mobile Preview */}
        <div className="absolute -right-1 top-1/2 z-20 w-[32%] -translate-y-1/2 sm:-right-3 sm:w-[30%]">
            <Image
            src="/images/android-preview.png"
            alt="Devora Android app dashboard preview"
            width={420}
            height={850}
            priority
            className="h-auto bg-white shadow-2xl"
            />
        </div>
        </div>
        </div>

      </div>
    </section>
  );
}
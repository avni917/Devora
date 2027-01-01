
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E2E2] bg-[#FBF9F9]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:px-12 lg:px-20">

        {/* Devora Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/devora-logo.svg"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-[#1B1C1C]">
            Devora<span className="text-[#737373]">.</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium text-[#555555] sm:gap-x-7">
          <a href="#features" className="transition-colors hover:text-black">
            Features
          </a>

          <a href="#experiences" className="transition-colors hover:text-black">
            For Technicians
          </a>

          <a href="#about" className="transition-colors hover:text-black">
            About
          </a>
        </div>

        {/* Account Actions */}
        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="text-sm font-medium text-[#1B1C1C] hover:text-[#737373]"
          >
            Login
          </Link>

          <Link
            href="/login"
            className="rounded-md bg-[#111111] px-6 py-2.5 text-sm font-medium !text-white transition-colors hover:bg-[#333333]"
          >
            Get Started
          </Link>
        </div>

      </nav>
    </header>
  );
}
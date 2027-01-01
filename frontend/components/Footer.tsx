import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E2E2] bg-[#FBF9F9]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3">
            <Image
                src="/images/devora-logo.svg"
                alt="Devora logo"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
            />

            <span className="font-display text-2xl font-bold tracking-tight text-[#1B1C1C]">
                Devora<span className="text-[#737373]">.</span>
            </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#737373]">
              Your devices, records and repairs — organised in one place.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Platform</h3>
            <ul className="space-y-3 text-sm text-[#737373]">
              <li><Link href="/#features" className="hover:text-black">Features</Link></li>
              <li><Link href="/#experiences" className="hover:text-black">Device Owners</Link></li>
              <li><Link href="/#experiences" className="hover:text-black">Technicians</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-3 text-sm text-[#737373]">
              <li><Link href="/#about" className="hover:text-black">About</Link></li>
              <li><Link href="/#contact" className="hover:text-black">Contact</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
        <h3 className="mb-4 text-sm font-semibold">Connect</h3>

        <div className="flex items-center gap-2">
            {/* Instagram */}
            <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E2E2] text-[#555555] transition hover:bg-[#F1EEEE] hover:text-black"
            >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            </a>

            {/* LinkedIn */}
            <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E2E2] text-[#555555] transition hover:bg-[#F1EEEE] hover:text-black"
            >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1A3.7 3.7 0 0 1 15.7 8.7c3.5 0 4.2 2.3 4.2 5.2v6.6h-3.4v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6H9V9Z" />
            </svg>
            </a>

            {/* GitHub */}
            <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E2E2] text-[#555555] transition hover:bg-[#F1EEEE] hover:text-black"
            >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.1 3.8 1.6.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3.1 0 0 .9-.3 3.1 1.1a10.7 10.7 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.2-5.1 5.5.4.4.8 1 .8 2v3c0 .4.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            </a>
        </div>

        <a
            href="mailto:contact@devora.app"
            className="mt-3 inline-block text-xs text-[#737373] hover:text-black"
        >
            contact@devora.app
        </a>
        </div>

        <div className="mt-12 border-t border-[#E5E2E2] pt-6 text-center text-xs text-[#737373] sm:text-left">
            © 2027 Devora. All rights reserved.
        </div>
      </div>
    </div>
    </footer>
  );
}

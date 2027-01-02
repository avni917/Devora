import OwnerSidebar from "./OwnerSidebar";
import OwnerTopbar from "./OwnerTopbar";
import OwnerMobileNav from "./OwnerMobileNav";
import AIAssistant from "./AIAssistant";
import Link from "next/link";

export default function OwnerLayout({
  children,
  activePath,
  searchQuery,
  onSearch,
}: {
  children: React.ReactNode;
  activePath: string;
  searchQuery?: string;
  onSearch?: (value: string) => void;
}) {
  return (
    <main className="min-h-screen bg-[#FBF9F9] text-[#1B1C1C]">
      <OwnerSidebar activePath={activePath} />
      <div className="min-h-screen md:pl-[68px]">
        <OwnerTopbar
          searchQuery={searchQuery}
          onSearch={onSearch}/>
        {children}
        <footer className="border-t border-[#E5E2E2] bg-white px-5 py-5 pb-20 sm:px-8 md:pb-5">
          <div className="mx-auto max-w-[1440px] text-center text-[11px] text-[#777777]">
            © 2027 Devora
            <span className="mx-2">|</span>
            <Link href="/" className="hover:underline">
              About
            </Link>
            <span className="mx-2">|</span>
            <Link href="/settings" className="hover:underline">
              Help &amp; Support
            </Link>
            <span className="mx-2">|</span>
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <span className="mx-2">|</span>
            <Link href="/terms" className="hover:underline">
              Terms &amp; Conditions
            </Link>
          </div>
        </footer>
      </div>
      <OwnerMobileNav activePath={activePath} />
      <AIAssistant />
    </main>
  );
}
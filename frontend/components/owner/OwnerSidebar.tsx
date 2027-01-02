import Image from "next/image";
import Link from "next/link";
const navigation = [
  { icon: "dashboard", label: "Overview", href: "/dashboard" },
  { icon: "devices", label: "My Devices", href: "/devices" },
  { icon: "devices_other", label: "Device Services", href: "/services" },
  { icon: "auto_awesome", label: "AI Assistant", href: "/ai-assistant" },
  { icon: "build", label: "Repair History", href: "/repairs" },
  { icon: "folder_open", label: "Document Vault", href: "/documents" },
];
export default function OwnerSidebar({
  activePath,
}: {
  activePath: string;
}) {
  return (
    <aside className="group fixed inset-y-0 left-0 z-40 hidden w-[68px] flex-col overflow-hidden border-r border-[#DADADA] bg-white transition-all duration-300 ease-in-out hover:w-[230px] md:flex">
      <Link
        href="/"
        aria-label="Devora home"
        className="flex h-[68px] shrink-0 items-center gap-3 overflow-hidden border-b border-[#E5E2E2] px-5">
        <Image
          src="/images/devora-logo.svg"
          alt="Devora"
          width={36}
          height={36}
          priority
          className="h-9 w-9 shrink-0 object-contain"
        />
        <span className="whitespace-nowrap font-display text-xl font-bold opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          Devora<span className="text-[#77727A]">.</span>
        </span>
      </Link>
      <nav className="flex flex-1 flex-col gap-2 px-3 py-4">
        {navigation.map((item) => {
          const isActive = activePath === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              title={item.label}
              className={`flex h-11 shrink-0 items-center gap-4 overflow-hidden rounded-lg px-[11px] transition-colors ${
                isActive
                  ? "bg-[#111B29] !text-white"
                  : "text-[#68636A] hover:bg-[#F3F0F0] hover:text-black"
              }`}>
              <span className="material-symbols-outlined shrink-0 text-[21px]">
                {item.icon}
              </span>
              <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="flex shrink-0 flex-col gap-2 border-t border-[#E5E2E2] px-3 py-4">
        <Link
          href="/settings"
          title="Settings"
          className="flex h-11 items-center gap-4 overflow-hidden rounded-lg px-[11px] text-[#68636A] hover:bg-[#F3F0F0]">
          <span className="material-symbols-outlined shrink-0">
            settings
          </span>
          <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Settings
          </span>
        </Link>

        <Link
          href="/login/owner"
          title="Logout"
          className="flex h-11 items-center gap-4 overflow-hidden rounded-lg px-[11px] text-[#68636A] hover:bg-[#F3F0F0]">
          <span className="material-symbols-outlined shrink-0">
            logout
          </span>
          <span className="whitespace-nowrap text-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Logout
          </span>
        </Link>
      </div>
    </aside>
  );
}
import Link from "next/link";
const mobileNavigation = [
  { icon: "dashboard", label: "Home", href: "/dashboard" },
  { icon: "devices", label: "Devices", href: "/devices" },
  { icon: "auto_awesome", label: "AI Help", href: "/ai-assistant" },
  { icon: "handyman", label: "Services", href: "/services" },
  { icon: "person", label: "Profile", href: "/settings" },
];

export default function OwnerMobileNav({
  activePath,
}: {
  activePath: string;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#E5E2E2] bg-white px-1 py-2 md:hidden">
      {mobileNavigation.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`flex flex-col items-center gap-1 text-[10px] ${
            activePath === item.href
              ? "font-semibold text-black"
              : "text-[#777777]"
          }`}>
          <span className="material-symbols-outlined text-xl">
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
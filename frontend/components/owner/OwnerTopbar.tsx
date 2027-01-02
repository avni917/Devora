import Image from "next/image";
import Link from "next/link";
export default function OwnerTopbar({
  searchQuery = "",
  onSearch,
  searchPlaceholder = "Search your devices...",
}: {
  searchQuery?: string;
  onSearch?: (value: string) => void;
  searchPlaceholder?: string;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-4 border-b border-[#DADADA] bg-white px-5 sm:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Link href="/" className="flex items-center gap-2 md:hidden">
          <Image
            src="/images/devora-logo.svg"
            alt="Devora"
            width={30}
            height={30}
            className="h-[30px] w-[30px] object-contain"/>
          <span className="font-display text-lg font-bold">Devora.</span>
        </Link>

        <div className="hidden w-full max-w-[345px] items-center gap-2 rounded-lg border border-[#DEDEDE] bg-[#F6F5F5] px-3 sm:flex">
          <span className="material-symbols-outlined text-lg text-[#777777]">
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearch?.(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-[#777777]"/>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2E2] hover:bg-[#F5F3F3]">
          <span className="material-symbols-outlined text-xl">
            notifications
          </span>
          <span className="absolute right-[7px] top-[6px] h-[7px] w-[7px] rounded-full bg-[#C94B4B]" />
        </button>
        <button type="button" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D9D9D9] to-[#888888]" />
          <span className="hidden text-sm font-medium sm:block">User</span>
          <span className="material-symbols-outlined hidden text-lg sm:block">
            expand_more
          </span>
        </button>
      </div>
    </header>
  );
}
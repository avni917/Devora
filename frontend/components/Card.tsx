
import Link from "next/link";

type CardProps = {
  title: string;
  description: string;
  label?: string;
  href?: string;
  linkText?: string;
};

export default function Card({
  title,
  description,
  label,
  href,
  linkText,
}: CardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#E5E2E2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BDB9B9] hover:shadow-lg sm:p-8">
      {label && (
        <span className="mb-5 w-fit font-mono text-xs uppercase tracking-widest text-[#737373]">
          {label}
        </span>
      )}

      <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#1B1C1C]">
        {title}
      </h3>

      <p className="flex-1 text-sm leading-7 text-[#737373]">
        {description}
      </p>

      {href && linkText && (
        <Link
          href={href}
          className="mt-6 w-fit text-sm font-semibold text-[#1B1C1C] transition-colors hover:text-[#737373]"
        >
          {linkText} →
        </Link>
      )}
    </article>
  );
}
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** UNIRESP shield mark + wordmark, links to the home page. */
export default function Logo({
  variant = "dark",
}: {
  /** "dark" wordmark for light backgrounds, "light" for dark backgrounds. */
  variant?: "dark" | "light";
}) {
  const wordmark = variant === "light" ? "text-white" : "text-brand-ink";
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 group"
      aria-label={`${site.name} home`}
    >
      <Image
        src="/logo.svg"
        alt=""
        width={40}
        height={47}
        className="h-10 w-auto transition-transform group-hover:scale-105"
        priority
      />
      <span className={`text-2xl font-extrabold tracking-tight ${wordmark}`}>
        UNI<span className="text-brand-lime-dark">RESP</span>
      </span>
    </Link>
  );
}

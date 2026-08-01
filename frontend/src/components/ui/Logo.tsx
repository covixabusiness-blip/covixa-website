import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "navbar" | "footer";
  className?: string;
};

export default function Logo({ variant = "navbar", className = "" }: LogoProps) {
  if (variant === "footer") {
    return (
      <Link href="/" className={`inline-block ${className}`}>
        <Image
          src="/logo.png"
          alt="Covixa — Protect. Prosper. Progress."
          width={220}
          height={220}
          className="h-28 w-auto"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`inline-flex overflow-hidden rounded-xl bg-black px-2.5 py-1 ${className}`}
    >
      <Image
        src="/logo.png"
        alt="Covixa — Protect. Prosper. Progress."
        width={140}
        height={140}
        priority
        className="h-[3.25rem] w-auto object-cover object-[center_20%]"
      />
    </Link>
  );
}

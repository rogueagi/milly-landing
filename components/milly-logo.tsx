import Image from "next/image";

interface MillyLogoProps {
  variant?: "light" | "dark";
}

export function MillyLogo({ variant = "light" }: MillyLogoProps) {
  return (
    <Image
      src="/milly-cream.png"
      alt="Milly"
      width={280}
      height={80}
      priority
      className={`w-auto h-16 sm:h-20 md:h-24 ${
        variant === "dark" ? "invert" : ""
      }`}
    />
  );
}

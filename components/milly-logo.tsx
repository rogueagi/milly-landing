interface MillyLogoProps {
  variant?: "light" | "dark";
}

export function MillyLogo({ variant = "light" }: MillyLogoProps) {
  return (
    <h1
      className={`font-serif text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight ${
        variant === "light" ? "text-milly-cream" : "text-milly-carbon"
      }`}
    >
      Milly
    </h1>
  );
}

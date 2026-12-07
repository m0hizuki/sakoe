import Image from "next/image";

interface SakoeLogoProps {
  size?: "sm" | "lg";
  className?: string;
}

export function SakoeLogo({ size = "sm", className = "" }: SakoeLogoProps) {
  const isLarge = size === "lg";
  const sizeClass = isLarge ? "h-[88px] w-auto" : "h-8 w-auto";

  return (
    <Image
      src="/sakoelogo.svg"
      alt="Sakoe"
      width={855}
      height={285}
      preload={isLarge}
      fetchPriority={isLarge ? "high" : undefined}
      className={`${sizeClass} select-none ${className}`.trim()}
    />
  );
}

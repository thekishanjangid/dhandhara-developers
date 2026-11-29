import Image from "next/image";
import { COMPANY } from "@/lib/company";

export function Logo({
  className = "h-12 w-auto object-contain",
  variant = "icon",
}: {
  className?: string;
  variant?: "full" | "icon";
}) {
  const isFull = variant === "full";

  return (
    <Image
      src={isFull ? COMPANY.logo.src : COMPANY.logo.iconSrc}
      alt={COMPANY.logo.alt}
      width={isFull ? COMPANY.logo.width : COMPANY.logo.iconWidth}
      height={isFull ? COMPANY.logo.height : COMPANY.logo.iconHeight}
      className={className}
      priority
    />
  );
}

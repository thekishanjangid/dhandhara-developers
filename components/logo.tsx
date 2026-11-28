import Image from "next/image";
import { COMPANY } from "@/lib/company";

export function Logo({
  className = "h-12 w-auto object-contain",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const image = (
    <Image
      src={COMPANY.logo.src}
      alt={COMPANY.logo.alt}
      width={COMPANY.logo.width}
      height={COMPANY.logo.height}
      className={className}
      priority
    />
  );

  if (onDark) {
    return (
      <span className="inline-flex items-center justify-center rounded-md bg-[#FDFBF7]/95 px-2 py-1 shadow-sm">
        {image}
      </span>
    );
  }

  return image;
}

import Image from "next/image";
import Link from "next/link";
import logoDark from "@/assets/brand/logo-anim-dark.svg";
import logoLight from "@/assets/brand/logo-anim-light.svg";
import { site } from "@/data/site";

/** الشعار المتحرك. الحركة داخل ملف SVG نفسه وتتوقف مع prefers-reduced-motion */
export function Logo({ onClick, light = false }: { onClick?: () => void; light?: boolean }) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${site.name}: الصفحة الرئيسية`} className="block shrink-0">
      <Image src={light ? logoLight : logoDark} alt="" unoptimized loading="eager" className="h-[50px] w-[113px] sm:h-[56px] sm:w-[127px]" />
    </Link>
  );
}

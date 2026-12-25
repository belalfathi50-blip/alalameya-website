import Image from "next/image";
import logo from "@/assets/brand/logo-anim-dark.svg";
import { site } from "@/data/site";

/** الشعار المتحرك بحجم كبير */
export function LogoBanner({ preload = false }: { preload?: boolean }) {
  return (
    <div className="bg-paper px-5 py-14 sm:py-20">
      <Image src={logo} alt={`شعار ${site.name}`} unoptimized preload={preload} className="mx-auto h-auto w-full max-w-[720px]" />
    </div>
  );
}

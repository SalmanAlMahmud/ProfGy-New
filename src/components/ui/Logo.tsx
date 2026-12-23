import clsx from "clsx";
import { BrandLogo, type BrandLogoProps } from "./BrandLogo";

export const BRAND_LOGO_SRC = "/images/profgy-logo-on-dark.png";

type LogoProps = Pick<BrandLogoProps, "height" | "priority" | "className">;

// Header and footer lockup: BrandLogo plus the hover lift inside a `group` link.
export function Logo({ className, ...props }: LogoProps) {
  return (
    <BrandLogo
      {...props}
      className={clsx(
        "transition-transform duration-300 ease-spring group-hover:scale-[1.03]",
        className
      )}
    />
  );
}

import Image from "next/image";
import clsx from "clsx";

// Intrinsic pixel sizes, so the logo is never stretched.
const ASSETS = {
  onDark: { src: "/images/profgy-logo-on-dark.png", width: 1243, height: 284 },
  onLight: { src: "/images/profgy-logo-on-light.png", width: 1243, height: 284 },
  mark: { src: "/images/profgy-mark.png", width: 321, height: 276 },
} as const;

export interface BrandLogoProps {
  variant?: "full" | "mark";
  /** The surface behind the logo. The site is dark, so that is the default. */
  theme?: "light" | "dark" | "auto";
  /** Rendered height in px. */
  height?: number;
  priority?: boolean;
  /** Pass "" when nearby text or a link label already names the brand. */
  alt?: string;
  className?: string;
}

export function BrandLogo({
  variant = "full",
  theme = "dark",
  height = 32,
  priority = false,
  alt = "ProfGy",
  className,
}: BrandLogoProps) {
  const render = (asset: (typeof ASSETS)[keyof typeof ASSETS], themeClass?: string) => (
    <Image
      src={asset.src}
      alt={alt}
      width={Math.round((height * asset.width) / asset.height)}
      height={height}
      priority={priority}
      className={clsx("shrink-0 select-none", className, themeClass)}
    />
  );

  if (variant === "mark") return render(ASSETS.mark);
  if (theme === "dark") return render(ASSETS.onDark);
  if (theme === "light") return render(ASSETS.onLight);

  // "auto" follows the operating system's colour scheme.
  return (
    <>
      {render(ASSETS.onLight, "[@media(prefers-color-scheme:dark)]:!hidden")}
      {render(ASSETS.onDark, "[@media(prefers-color-scheme:light)]:!hidden")}
    </>
  );
}

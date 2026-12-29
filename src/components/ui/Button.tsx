import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * The site's one action style: ink block, square, turning green on hover.
 * `plain` is an underlined text link with a full-size tap target.
 */
export default function Button({
  href,
  variant = "solid",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: "solid" | "plain";
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls =
    variant === "solid"
      ? `inline-flex min-h-12 items-center justify-center gap-2.5 bg-ink px-6 text-[16px] font-medium text-page transition-colors duration-200 hover:bg-green active:translate-y-px ${className}`
      : `group inline-flex min-h-12 items-center text-[17px] font-medium ${className}`;
  const body = variant === "solid" ? children : <span className="link">{children}</span>;
  if (/^[/#]/.test(href) && !href.endsWith(".pdf")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {body}
      </Link>
    );
  }
  const tab = href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener" };
  return (
    <a href={href} className={cls} {...tab} {...rest}>
      {body}
    </a>
  );
}

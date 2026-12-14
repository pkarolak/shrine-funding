import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  arrow?: boolean;
  external?: boolean;
} & Pick<VariantProps<typeof buttonVariants>, "variant">;

export function Cta({ href, children, className, variant = "default", arrow = true, external }: CtaProps) {
  const classes = cn(buttonVariants({ variant, size: "xl" }), className);
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowRightIcon
          aria-hidden="true"
          className="transition-transform duration-300 group-hover/button:translate-x-0.5"
        />
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn("group/button", classes)}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("group/button", classes)}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2 font-medium", className)}>
      <span className="link-draw pb-0.5">{children}</span>
      <ArrowRightIcon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}

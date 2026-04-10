import Link from "next/link";
import { type ReactNode } from "react";

type ButtonBaseProps = {
  children: ReactNode;
  variant?: "outline" | "solid";
  className?: string;
};

type ButtonAsButtonProps = ButtonBaseProps & {
  type?: "button" | "submit" | "reset";
};

type ButtonAsLinkProps = ButtonBaseProps & {
  href: string;
  type?: never;
};

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({
  children,
  variant = "outline",
  className = "",
  type = "button",
  href,
}: ButtonProps) {
  const baseClassName =
    "inline-flex items-center justify-center border px-8 py-3 text-base tracking-[-0.02em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(5,4,14,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paradise-dark focus-visible:ring-offset-2 active:translate-y-0";

  const variantClassName =
    variant === "solid"
      ? "border-paradise-dark bg-paradise-dark text-white hover:bg-black"
      : "border-paradise-dark bg-transparent text-paradise-dark hover:bg-paradise-dark hover:text-white";

  const buttonClassName = `${baseClassName} ${variantClassName} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={buttonClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={buttonClassName}>
      {children}
    </button>
  );
}

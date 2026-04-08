import { type ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "outline" | "solid";
  className?: string;
};

export function Button({
  children,
  variant = "outline",
  className = "",
}: ButtonProps) {
  const baseClassName =
    "inline-flex items-center justify-center border px-8 py-3 text-base tracking-[-0.02em] transition-colors";

  const variantClassName =
    variant === "solid"
      ? "border-paradise-dark bg-paradise-dark text-white hover:bg-black"
      : "border-paradise-dark bg-transparent text-paradise-dark hover:bg-paradise-dark hover:text-white";

  return (
    <button type="button" className={`${baseClassName} ${variantClassName} ${className}`.trim()}>
      {children}
    </button>
  );
}

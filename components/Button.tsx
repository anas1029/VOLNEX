import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  external = false,
  children,
  className = "",
  id,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3 text-sm gap-2",
    lg: "px-8 py-4 text-base gap-3",
  };

  const variantStyles = {
    primary:
      "bg-accent-violet text-white hover:bg-[#6d28d9] shadow-lg shadow-accent-violet/20 hover:shadow-accent-violet/40 hover:-translate-y-0.5",
    secondary:
      "bg-glass-bg border border-glass-border text-text-primary hover:bg-glass-bg-hover hover:border-glass-border-hover hover:-translate-y-0.5",
    outline:
      "bg-transparent border border-glass-border text-text-secondary hover:text-text-primary hover:border-accent-violet/50 hover:-translate-y-0.5",
  };

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClassName}
        id={id}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={combinedClassName} id={id}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName} id={id}>
      {children}
    </button>
  );
}

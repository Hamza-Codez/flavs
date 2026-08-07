import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
}

const BASE = "inline-block rounded-md px-6 py-3 font-body font-semibold tracking-wide transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const VARIANTS = {
  solid: "bg-flame text-ink hover:bg-flame-bright hover:scale-[1.03] hover:shadow-[0_0_24px_var(--color-flame-glow)] active:scale-[0.98]",
  outline: "border border-cream text-cream hover:border-flame hover:text-flame hover:bg-flame/10 active:scale-[0.98]",
};

export function Button({ variant = "solid", className = "", children, href, target, rel, ...props }: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={`${classes} text-center`} onClick={props.onClick as any}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

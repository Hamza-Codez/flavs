import { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type BaseProps = {
  variant?: "solid" | "outline";
  className?: string;
  children: ReactNode;
};

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = AnchorButtonProps | NativeButtonProps;

const BASE =
  "inline-block rounded-md px-6 py-3 font-body font-semibold tracking-wide transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const VARIANTS = {
  solid:
    "bg-flame text-ink hover:bg-flame-bright hover:scale-[1.03] hover:shadow-[0_0_24px_var(--color-flame-glow)] active:scale-[0.98]",
  outline:
    "border border-cream text-cream hover:border-flame hover:text-flame hover:bg-flame/10 active:scale-[0.98]",
};

export function Button({
  variant = "solid",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`;

  if (typeof props.href === "string") {
    const { href, ...anchorProps } = props as AnchorButtonProps;
    return (
      <a href={href} className={`${classes} text-center`} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as NativeButtonProps)}>
      {children}
    </button>
  );
}

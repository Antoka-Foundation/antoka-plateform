import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 text-center py-2 rounded-[var(--radius-md)] font-sans font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-quart)] focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "",
        secondary: "",
        link: "bg-transparent underline-offset-4",
      },
      size: {
        md: "min-h-11 px-5 text-sm",
        lg: "min-h-13 px-6 text-base",
      },
      tone: {
        night: "",
        paper: "",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        tone: "night",
        class:
          "bg-gold-500 text-navy-900 hover:bg-gold-600 focus-visible:outline-gold-400",
      },
      {
        variant: "primary",
        tone: "paper",
        class:
          "bg-navy-900 text-ivory-50 hover:bg-navy-800 focus-visible:outline-navy-900",
      },
      {
        variant: "secondary",
        tone: "night",
        class:
          "border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 focus-visible:outline-gold-400",
      },
      {
        variant: "secondary",
        tone: "paper",
        class:
          "border border-navy-900/20 text-navy-900 hover:bg-navy-900/5 focus-visible:outline-navy-900",
      },
      {
        variant: "link",
        tone: "night",
        class: "text-gold-400 hover:underline",
      },
      {
        variant: "link",
        tone: "paper",
        class: "text-gold-700 hover:underline",
      },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      tone: "night",
    },
  },
);

type ButtonStyles = VariantProps<typeof buttonStyles>;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyles;

export function Button({
  className,
  variant,
  size,
  tone,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonStyles({ variant, size, tone }), className)}
      {...props}
    />
  );
}

type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  ButtonStyles;

export function LinkButton({
  className,
  variant,
  size,
  tone,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={cn(buttonStyles({ variant, size, tone }), className)}
      {...props}
    />
  );
}

export { buttonStyles };

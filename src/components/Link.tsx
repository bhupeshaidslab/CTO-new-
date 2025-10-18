import { clsx } from 'clsx';
import type { AnchorHTMLAttributes } from 'react';
import { forwardRef } from 'react';

export type LinkVariant = 'primary' | 'subtle' | 'muted' | 'contrast';
export type LinkUnderline = 'always' | 'hover' | 'never';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
  underline?: LinkUnderline;
}

const baseClasses =
  'inline-flex items-center gap-2 font-medium tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-colors duration-fast ease-soft';

const variantClasses: Record<LinkVariant, string> = {
  primary: 'text-[color:var(--component-link-color)] hover:text-[color:var(--component-link-color-hover)]',
  subtle: 'text-[color:var(--component-link-color-subtle)] hover:text-content',
  muted: 'text-content-muted hover:text-content',
  contrast: 'text-[color:var(--component-link-color-contrast)] hover:text-[color:var(--color-accent-hover)]',
};

const underlineClasses: Record<LinkUnderline, string> = {
  always: 'underline decoration-[length:var(--component-link-underline-size)] underline-offset-[var(--component-link-underline-offset)]',
  hover: 'decoration-[length:var(--component-link-underline-size)] underline-offset-[var(--component-link-underline-offset)] hover:underline',
  never: 'no-underline',
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { children, className, variant = 'primary', underline = 'hover', ...props },
  ref
) {
  return (
    <a ref={ref} className={clsx(baseClasses, variantClasses[variant], underlineClasses[underline], className)} {...props}>
      {children}
    </a>
  );
});

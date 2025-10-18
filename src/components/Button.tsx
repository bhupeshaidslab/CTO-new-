import { clsx } from 'clsx';
import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';
import { forwardRef } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIconPosition = 'leading' | 'trailing';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  isLoading?: boolean;
}

const baseClasses =
  'relative inline-flex items-center justify-center font-medium tracking-tight gap-[var(--component-button-gap)] rounded-md transition-[background-color,color,box-shadow,transform] duration-fast ease-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-60';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'text-sm min-h-[var(--component-button-height-sm)] px-[var(--component-button-padding-x-sm)] py-[var(--component-button-padding-y-sm)]',
  md: 'text-base min-h-[var(--component-button-height-md)] px-[var(--component-button-padding-x-md)] py-[var(--component-button-padding-y-md)]',
  lg: 'text-lg min-h-[var(--component-button-height-lg)] px-[var(--component-button-padding-x-lg)] py-[var(--component-button-padding-y-lg)]',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-contrast shadow-sm hover:bg-primary-hover active:bg-primary-active',
  secondary:
    'bg-[color:var(--component-button-secondary-bg)] text-[color:var(--component-button-secondary-text)] border border-[color:var(--component-button-secondary-border)] shadow-sm hover:bg-[color:var(--component-button-secondary-bg-hover)]',
  ghost:
    'bg-transparent text-[color:var(--component-button-ghost-text)] hover:text-content hover:bg-[color:var(--color-surface-raised)]',
  destructive: 'bg-danger text-danger-contrast shadow-sm hover:bg-danger-hover',
  link:
    'bg-transparent text-[color:var(--component-link-color)] underline decoration-[length:var(--component-link-underline-size)] underline-offset-[var(--component-link-underline-offset)] hover:text-[color:var(--component-link-color-hover)] shadow-none',
};

const spinner = (
  <svg
    className="h-4 w-4 animate-spin text-current"
    viewBox="0 0 24 24"
    role="presentation"
    aria-hidden
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
      fill="none"
    />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { children, className, variant = 'primary', size = 'md', icon, iconPosition = 'leading', isLoading = false, disabled, ...props },
  ref
) {
  const content: ReactElement | ReactNode = isLoading ? spinner : icon;
  const isTrailing = iconPosition === 'trailing';
  const showIcon = Boolean(content);

  return (
    <button
      ref={ref}
      className={clsx(baseClasses, sizeClasses[size], variantClasses[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {showIcon && iconPosition === 'leading' && (
        <span className="flex items-center justify-center text-inherit leading-none">{content}</span>
      )}
      <span className="flex items-center justify-center">{children}</span>
      {showIcon && isTrailing && (
        <span className="flex items-center justify-center text-inherit leading-none">{content}</span>
      )}
    </button>
  );
});

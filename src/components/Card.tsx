import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';

export type CardTag = 'div' | 'article' | 'section';
export type CardPadding = 'sm' | 'md' | 'lg';
export type CardTone = 'default' | 'muted' | 'contrast';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: CardTag;
  padding?: CardPadding;
  tone?: CardTone;
  interactive?: boolean;
  elevated?: boolean;
}

const paddingClasses: Record<CardPadding, string> = {
  sm: 'p-sm',
  md: 'p-md',
  lg: 'p-lg',
};

const toneClasses: Record<CardTone, string> = {
  default: 'bg-[color:var(--component-card-background)] border-[color:var(--component-card-border-color)]',
  muted: 'bg-surface border-[color:var(--color-border)]',
  contrast: 'bg-[color:var(--color-surface-elevated)] border-transparent',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { as: Component = 'div', padding = 'md', tone = 'default', interactive = false, elevated = false, className, children, tabIndex, ...props },
  ref
) {
  const computedTabIndex = interactive ? tabIndex ?? 0 : tabIndex;

  return (
    <Component
      ref={ref as never}
      tabIndex={computedTabIndex}
      className={clsx(
        'relative flex flex-col gap-[var(--component-card-gap)] rounded-lg border shadow-sm transition-all duration-fast ease-soft',
        toneClasses[tone],
        paddingClasses[padding],
        elevated && 'shadow-lg',
        interactive &&
          'cursor-pointer focus:outline-none focus-visible:-translate-y-px focus-visible:shadow-xl focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface hover:-translate-y-[1px] hover:shadow-xl',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

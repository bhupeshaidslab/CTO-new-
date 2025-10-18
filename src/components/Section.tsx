import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';

import type { ContainerProps } from './Container';
import { Container } from './Container';

export type SectionTag = 'section' | 'div' | 'article';
export type SectionVariant = 'default' | 'muted' | 'contrast' | 'transparent';
export type SectionPadding = 'sm' | 'md' | 'lg';
export type SectionDivider = 'none' | 'top' | 'bottom' | 'both';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: SectionTag;
  variant?: SectionVariant;
  padding?: SectionPadding;
  divider?: SectionDivider;
  withContainer?: boolean;
  containerProps?: ContainerProps;
}

const variantClasses: Record<SectionVariant, string> = {
  default: 'bg-[color:var(--component-section-background)]',
  muted: 'bg-[color:var(--component-section-background-muted)]',
  contrast: 'bg-[var(--component-section-background-contrast)]',
  transparent: 'bg-transparent',
};

const paddingClasses: Record<SectionPadding, string> = {
  sm: 'py-[var(--component-section-padding-y-sm)]',
  md: 'py-[var(--component-section-padding-y-md)]',
  lg: 'py-[var(--component-section-padding-y-lg)]',
};

const dividerClasses: Record<SectionDivider, string> = {
  none: '',
  top: 'border-t border-divider',
  bottom: 'border-b border-divider',
  both: 'border-y border-divider',
};

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  {
    as: Component = 'section',
    variant = 'default',
    padding = 'md',
    divider = 'none',
    withContainer = false,
    containerProps,
    className,
    children,
    ...props
  },
  ref
) {
  const content = withContainer ? <Container {...containerProps}>{children}</Container> : children;

  return (
    <Component
      ref={ref as never}
      className={clsx(
        'relative w-full transition-colors duration-slow ease-soft',
        variantClasses[variant],
        paddingClasses[padding],
        dividerClasses[divider],
        className
      )}
      {...props}
    >
      {content}
    </Component>
  );
});

import { clsx } from 'clsx';
import type {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  ElementType,
  ReactElement,
} from 'react';
import { forwardRef } from 'react';

export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type HeadingTone = 'default' | 'muted' | 'inverted' | 'primary' | 'accent';
export type HeadingAlign = 'start' | 'center' | 'end';

type PolymorphicRef<T extends ElementType> = ComponentPropsWithRef<T>['ref'];

type HeadingProps<T extends ElementType> = {
  as?: T;
  size?: HeadingSize;
  tone?: HeadingTone;
  align?: HeadingAlign;
  maxWidth?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'color'>;

const sizeClasses: Record<HeadingSize, string> = {
  xs: 'text-sm',
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-3xl md:text-4xl',
  xl: 'text-4xl md:text-5xl',
  '2xl': 'text-5xl md:text-6xl',
  '3xl': 'text-6xl md:text-[3.5rem] leading-[var(--line-height-5xl)]',
  '4xl': 'text-[3.5rem] md:text-[4.5rem] leading-[var(--line-height-6xl)]',
};

const toneClasses: Record<HeadingTone, string> = {
  default: 'text-content-strong',
  muted: 'text-content',
  inverted: 'text-content-inverse',
  primary: 'text-primary',
  accent: 'text-accent',
};

const alignClasses: Record<HeadingAlign, string> = {
  start: 'text-left',
  center: 'text-center',
  end: 'text-right',
};

const largeSizes = new Set<HeadingSize>(['lg', 'xl', '2xl', '3xl', '4xl']);

const HeadingComponent = forwardRef(
  <T extends ElementType = 'h2'>(
    {
      as,
      size = 'lg',
      tone = 'default',
      align = 'start',
      maxWidth = false,
      className,
      children,
      ...props
    }: HeadingProps<T>,
    ref: PolymorphicRef<T>
  ) => {
    const Component = as ?? 'h2';
    const letterSpacing = largeSizes.has(size)
      ? 'tracking-[var(--component-heading-letter-spacing-tight)]'
      : 'tracking-normal';

    return (
      <Component
        ref={ref}
        className={clsx(
          'font-display font-semibold text-balance',
          sizeClasses[size],
          toneClasses[tone],
          alignClasses[align],
          letterSpacing,
          maxWidth && 'max-w-[var(--component-text-max-width)]',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
) as <T extends ElementType = 'h2'>(
  props: HeadingProps<T> & { ref?: PolymorphicRef<T> }
) => ReactElement | null;

HeadingComponent.displayName = 'Heading';

export const Heading = HeadingComponent;

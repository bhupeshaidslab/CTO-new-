import { clsx } from 'clsx';
import type {
  ComponentPropsWithoutRef,
  ComponentPropsWithRef,
  ElementType,
  ReactElement,
} from 'react';
import { forwardRef } from 'react';

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TextTone =
  | 'default'
  | 'muted'
  | 'subtle'
  | 'inverted'
  | 'contrast'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';
export type TextAlign = 'start' | 'center' | 'end' | 'justify';
export type TextWeight = 'regular' | 'medium' | 'semibold';
export type TextLeading = 'relaxed' | 'normal' | 'snug' | 'tight';

type PolymorphicRef<T extends ElementType> = ComponentPropsWithRef<T>['ref'];

type TextProps<T extends ElementType> = {
  as?: T;
  size?: TextSize;
  tone?: TextTone;
  weight?: TextWeight;
  align?: TextAlign;
  leading?: TextLeading;
  maxWidth?: boolean;
  truncate?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'color'>;

const sizeClasses: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const toneClasses: Record<TextTone, string> = {
  default: 'text-content',
  muted: 'text-content-muted',
  subtle: 'text-content-subtle',
  inverted: 'text-content-inverse',
  contrast: 'text-primary',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
};

const alignClasses: Record<TextAlign, string> = {
  start: 'text-left',
  center: 'text-center',
  end: 'text-right',
  justify: 'text-justify',
};

const weightClasses: Record<TextWeight, string> = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
};

const leadingClasses: Record<TextLeading, string> = {
  relaxed: 'leading-relaxed',
  normal: 'leading-normal',
  snug: 'leading-snug',
  tight: 'leading-tight',
};

const TextComponent = forwardRef(
  <T extends ElementType = 'p'>(
    {
      as,
      size = 'md',
      tone = 'default',
      weight = 'regular',
      align = 'start',
      leading = 'normal',
      maxWidth = false,
      truncate = false,
      className,
      children,
      ...props
    }: TextProps<T>,
    ref: PolymorphicRef<T>
  ) => {
    const Component = as ?? 'p';

    return (
      <Component
        ref={ref}
        className={clsx(
          'font-sans',
          sizeClasses[size],
          toneClasses[tone],
          alignClasses[align],
          weightClasses[weight],
          leadingClasses[leading],
          maxWidth && 'max-w-[var(--component-text-max-width)]',
          truncate && 'truncate',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
) as <T extends ElementType = 'p'>(
  props: TextProps<T> & { ref?: PolymorphicRef<T> }
) => ReactElement | null;

TextComponent.displayName = 'Text';

export const Text = TextComponent;

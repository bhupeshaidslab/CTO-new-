import { clsx } from 'clsx';
import type { SVGAttributes } from 'react';
import { forwardRef } from 'react';

export type IconName =
  | 'arrow-right'
  | 'check'
  | 'close'
  | 'info'
  | 'alert'
  | 'sparkle'
  | 'external-link';
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type IconTone = 'default' | 'muted' | 'contrast' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'color'> {
  name: IconName;
  size?: IconSize;
  tone?: IconTone;
  label?: string;
}

const ICON_PATHS: Record<IconName, JSX.Element[]> = {
  'arrow-right': [<path key="1" d="M5 12h14" />, <path key="2" d="m13 5 7 7-7 7" />],
  check: [<path key="1" d="m5 13.5 4.5 4.5L19 7.5" />],
  close: [<path key="1" d="m6 6 12 12" />, <path key="2" d="m18 6-12 12" />],
  info: [
    <circle key="1" cx="12" cy="12" r="9" />,
    <path key="2" d="M12 10v6" />,
    <path key="3" d="M12 7h.01" />,
  ],
  alert: [
    <path key="1" d="m12 3 9 16H3l9-16Z" />,
    <path key="2" d="M12 10v4" />,
    <path key="3" d="M12 17h.01" />,
  ],
  sparkle: [
    <path key="1" d="m12 3 1.9 5.7H20l-4.7 3.4 1.8 5.9L12 14.8l-5.1 3.2 1.8-5.9L4 8.7h6.1L12 3Z" />,
  ],
  'external-link': [
    <path key="1" d="M14 4h6v6" />,
    <path key="2" d="M10 14 20 4" />,
    <path key="3" d="M5 10v9a1 1 0 0 0 1 1h9" />,
  ],
};

const sizeToValue: Record<IconSize, string> = {
  xs: 'var(--component-icon-size-xs)',
  sm: 'var(--component-icon-size-sm)',
  md: 'var(--component-icon-size-md)',
  lg: 'var(--component-icon-size-lg)',
  xl: 'var(--component-icon-size-xl)',
};

const toneClasses: Record<IconTone, string> = {
  default: 'text-content',
  muted: 'text-content-muted',
  contrast: 'text-content-strong',
  accent: 'text-accent',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
};

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 'md', tone = 'default', label, className, strokeWidth = 1.75, ...props },
  ref
) {
  const ariaHidden = label ? undefined : true;
  const role = label ? 'img' : 'presentation';
  const titleId = label ? `${name}-title` : undefined;

  const dimension = sizeToValue[size];

  return (
    <svg
      ref={ref}
      className={clsx('shrink-0', toneClasses[tone], className)}
      style={{ width: dimension, height: dimension }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      role={role}
      aria-labelledby={titleId}
      focusable="false"
      {...props}
    >
      {label ? <title id={titleId}>{label}</title> : null}
      {ICONS[name]}
    </svg>
  );
});

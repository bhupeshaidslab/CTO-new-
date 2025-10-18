import { clsx } from 'clsx';
import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'fluid';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  bleed?: boolean;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: 'max-w-content-sm',
  md: 'max-w-content-md',
  lg: 'max-w-content-lg',
  xl: 'max-w-content-xl',
  fluid: 'max-w-none',
};

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { className, children, size = 'lg', bleed = false, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={clsx(
        'mx-auto w-full',
        sizeClasses[size],
        bleed ? 'px-0' : 'px-md md:px-lg xl:px-xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

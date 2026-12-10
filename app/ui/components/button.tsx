import type { ButtonHTMLAttributes, CSSProperties, ReactNode, Ref } from 'react';
import './components.css';

type Variant = 'primary' | 'ghost';

function cls(variant: Variant, small: boolean | undefined, extra?: string) {
  return ['btn', variant === 'primary' ? 'primary' : '', small ? 'sm' : '', extra ?? ''].filter(Boolean).join(' ');
}

interface LinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  small?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** A pill-shaped link. `variant="primary"` is the orange call-to-action. */
export function ButtonLink({ href, children, variant = 'primary', small, className, style }: LinkProps) {
  return (
    <a className={cls(variant, small, className)} href={href} style={style}>
      {children}
    </a>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: Ref<HTMLButtonElement>;
  variant?: Variant;
  small?: boolean;
}

/** The same pill as a real `<button>`. */
export function Button({ variant = 'primary', small, className, children, ...rest }: ButtonProps) {
  return (
    <button className={cls(variant, small, className)} {...rest}>
      {children}
    </button>
  );
}

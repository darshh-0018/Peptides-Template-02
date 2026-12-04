import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

export type ButtonVariant =
  | 'dark'
  | 'primary'
  | 'secondary'
  | 'outline-lilac'
  | 'white'
  | 'subscribe';

export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonShape = 'rounded' | 'pill' | 'card';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  iconSrc?: string;
  iconAlt?: string;
  iconPosition?: 'left' | 'right';
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  dark: 'bg-[#061a3f] text-white hover:bg-[#0b275c]',
  primary: 'text-white hover:brightness-105 shadow-[var(--shadow-primary-btn)]',
  secondary:
    'bg-white text-[#061a3f] border-[1.5px] border-solid border-[#d6e4f5] hover:border-[#cdb6ea] hover:bg-[#fbfaff]',
  'outline-lilac':
    'bg-white text-[#061a3f] border-[1.5px] border-solid border-[#ece0fa] hover:border-[#cdb6ea] hover:bg-[#fbfaff]',
  white: 'bg-white text-[#5c0ac0] hover:bg-[#fbfaff]',
  subscribe: 'text-white hover:brightness-105 shadow-[var(--shadow-subscribe)]',
};

const VARIANT_STYLES: Partial<Record<ButtonVariant, CSSProperties>> = {
  primary: {
    backgroundImage: 'var(--gradient-primary-btn)',
    boxShadow: 'var(--shadow-primary-btn)',
  },
  subscribe: {
    backgroundImage: 'var(--gradient-subscribe-btn)',
    boxShadow: 'var(--shadow-subscribe)',
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-[40px] px-[18px] rounded-[10px]',
  md: 'h-[46px] px-[22px] rounded-[12px]',
  lg: 'h-[52px] px-[26px] rounded-[12px]',
};

function getShapeSizeClasses(shape: ButtonShape, size: ButtonSize): string {
  if (shape === 'pill') {
    return 'rounded-[999px] px-[26px] py-[16px] gap-[10px] font-sans text-[15px] font-bold leading-[1.2]';
  }
  if (shape === 'card') {
    return 'h-[44px] px-[18px] rounded-[10px] gap-[8px] font-sans text-[14px] font-bold leading-[1.2]';
  }
  return `gap-[8px] text-ui-button ${SIZE_CLASSES[size]}`;
}

export function Button(props: ButtonProps) {
  const {
    variant = 'dark',
    size = 'md',
    shape = 'rounded',
    fullWidth = false,
    iconSrc,
    iconAlt = '',
    iconPosition = 'right',
    children,
    className = '',
    style,
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center transition-all duration-150 cursor-pointer select-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5c0ac0]',
    VARIANT_CLASSES[variant],
    getShapeSizeClasses(shape, size),
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle: CSSProperties = {
    ...VARIANT_STYLES[variant],
    ...style,
  };

  const iconEl = iconSrc ? (
    <img
      src={iconSrc}
      alt={iconAlt}
      aria-hidden={iconAlt === ''}
      className="shrink-0 w-auto h-auto"
    />
  ) : null;

  const content = (
    <>
      {iconPosition === 'left' && iconEl}
      <span>{children}</span>
      {iconPosition === 'right' && iconEl}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as Omit<ButtonAsAnchor, keyof BaseButtonProps>;
    return (
      <a {...anchorProps} href={props.href} className={classes} style={mergedStyle}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseButtonProps>;
  return (
    <button
      type={buttonProps.type ?? 'button'}
      {...buttonProps}
      className={classes}
      style={mergedStyle}
    >
      {content}
    </button>
  );
}

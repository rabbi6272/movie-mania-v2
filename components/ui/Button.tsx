import Link from "next/link";
import { Button as HeroButton, Spinner, buttonVariants } from "@heroui/react";

interface ButtonProps {
  children?: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  varient?: 'primary' | 'outline' | 'glass' | 'secondary' | 'ghost' | 'danger' | 'danger-soft'
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  loading?: boolean
  ariaLabel?: string
  type?: 'submit' | 'button'
}

export function Button({ onClick, href, className, children, varient = 'primary', size = 'md', icon, loading = false, ariaLabel, type = 'submit' }: ButtonProps) {
  const variant = varient === 'glass' ? 'ghost' : varient
  const isIconOnly = !!icon && !children
  const classes = [varient === 'glass' ? 'button--glass' : '', className]
    .filter(Boolean)
    .join(' ')

  const content = loading ? (
    <Spinner size="sm" color="current" />
  ) : (
    <>
      {icon && <span className="material-symbols-rounded">{icon}</span>}
      {children}
    </>)

  if (href) {
    return (
      <Link href={href} className={buttonVariants({ variant, size, isIconOnly, className: classes })} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <HeroButton
      type={type}
      onPress={onClick}
      isPending={loading}
      variant={variant}
      size={size}
      isIconOnly={isIconOnly}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </HeroButton>
  )
}

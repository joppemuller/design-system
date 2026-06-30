import { cn } from '@/utils/cn'
import styles from './Skeleton.module.css'

interface SkeletonProps {
  width?: string
  height?: string
  circle?: boolean
  className?: string
}

export function Skeleton({ width = '100%', height = '1rem', circle, className }: SkeletonProps) {
  return (
    <div
      className={cn(styles.skeleton, circle && styles.circle, className)}
      style={{ width, height }}
      aria-hidden
    />
  )
}

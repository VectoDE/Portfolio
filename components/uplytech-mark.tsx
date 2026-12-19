import { cn } from "@/lib/utils"

/** Geometric UplyTech mark: an upward chevron inside a frame. */
export function UplyTechMark({ className }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn("h-10 w-10", className)}>
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13 28.5 24 17l11 11.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <path
        d="M13 35 24 23.5 35 35"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        opacity="0.45"
      />
    </svg>
  )
}

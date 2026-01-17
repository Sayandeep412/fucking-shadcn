import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-none border-2 px-2.5 py-0.5 text-xs font-bold uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary/20 text-primary shadow-[2px_2px_0px_0px_rgba(0,255,153,0.5)] hover:bg-primary hover:text-primary-foreground",
        secondary:
          "border-secondary bg-secondary/20 text-secondary shadow-[2px_2px_0px_0px_rgba(255,0,85,0.5)] hover:bg-secondary hover:text-secondary-foreground",
        destructive:
          "border-destructive bg-destructive/20 text-destructive shadow-[2px_2px_0px_0px_rgba(255,0,0,0.5)] hover:bg-destructive hover:text-destructive-foreground",
        outline: "text-foreground border-foreground shadow-[2px_2px_0px_0px_rgba(255,255,255,0.5)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

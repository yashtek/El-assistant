import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full px-4 py-2.5 rounded-lg border border-input/50 bg-background/50 text-base font-medium transition-all duration-200 outline-none placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:bg-background hover:border-input disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:ring-destructive/30 file:border-0 file:bg-transparent file:font-medium file:text-foreground dark:border-input/30 dark:bg-background/30 dark:hover:border-input/50 dark:focus-visible:bg-background/50",
        className
      )}
      {...props}
    />
  )
}

export { Input }

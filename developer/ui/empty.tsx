// Adapted from shadcn/ui new-york-v4 (see LICENSE.txt).
import type {ComponentProps} from "react"
import {cn} from "./utils"

type Props = ComponentProps<"div">

export function Empty({className, ...props}: Props) {
  return <div data-slot="empty"
    className={cn("flex min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border-dashed p-6 text-center text-balance", className)}
    {...props} />
}

export function EmptyHeader({className, ...props}: Props) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col items-center gap-2 text-center", className)} {...props} />
}

export function EmptyTitle({className, ...props}: Props) {
  return <div data-slot="empty-title" className={cn("text-lg font-medium tracking-tight", className)} {...props} />
}

export function EmptyDescription({className, ...props}: Props) {
  return <div data-slot="empty-description" className={cn("text-sm/relaxed text-muted-foreground", className)} {...props} />
}

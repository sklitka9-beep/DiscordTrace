import { cn } from "@/lib/utils"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
}

export function Spinner({ className, size = "md", ...props }: SpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-16 h-16"
  }

  return (
    <div
      className={cn(
        "border-4 border-primary border-t-transparent rounded-full animate-spin",
        sizeClasses[size],
        className
      )}
      {...props}
    />
  )
}

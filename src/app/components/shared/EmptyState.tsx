import { Search } from 'lucide-react'

interface EmptyStateProps {
  message: string
  icon?: React.ReactNode
  className?: string
}

export function EmptyState({ message, icon, className = '' }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground ${className}`}>
      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
        {icon ?? <Search size={22} />}
      </div>
      <p className="text-center max-w-xs">{message}</p>
    </div>
  )
}

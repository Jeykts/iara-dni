'use client'

import { Home, Newspaper, Phone, Smile } from 'lucide-react'

const items = [
  { key: 'inicio', label: 'Inicio', Icon: Home },
  { key: 'novedades', label: 'Novedades', Icon: Newspaper },
  { key: 'telefonos', label: 'Teléfonos', Icon: Phone },
  { key: 'tina', label: 'Tina', Icon: Smile },
] as const

export function BottomNav({
  active = 'inicio',
  onHome,
}: {
  active?: string
  onHome?: () => void
}) {
  return (
    <nav className="sticky bottom-0 z-20 grid grid-cols-4 border-t border-border bg-card px-2 pb-2 pt-2.5">
      {items.map(({ key, label, Icon }) => {
        const isActive = key === active
        return (
          <button
            key={key}
            type="button"
            onClick={key === 'inicio' ? onHome : undefined}
            className="flex flex-col items-center gap-1 py-1"
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon
              className={`size-6 ${isActive ? 'text-brand' : 'text-muted-foreground'}`}
              strokeWidth={isActive ? 2.4 : 2}
            />
            <span
              className={`text-xs ${isActive ? 'font-bold text-brand' : 'text-muted-foreground'}`}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

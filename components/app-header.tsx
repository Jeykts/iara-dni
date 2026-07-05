'use client'

import { ArrowLeft, BadgeCheck, Menu, RotateCw } from 'lucide-react'

interface AppHeaderProps {
  variant: 'home' | 'page'
  title?: string
  greeting?: string
  avatar?: string
  onBack?: () => void
  onRefresh?: () => void
}

export function AppHeader({
  variant,
  title,
  greeting,
  avatar,
  onBack,
  onRefresh,
}: AppHeaderProps) {
  return (
    <header className="rounded-b-3xl bg-brand text-brand-foreground shadow-lg shadow-brand/20">
      {variant === 'home' ? (
        <div className="px-5 pb-5 pt-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Abrir menú"
              className="rounded-lg p-1 transition active:scale-90"
            >
              <Menu className="size-7" />
            </button>
            <h1 className="text-2xl font-medium tracking-tight">
              <span className="font-light opacity-90">mi</span>
              <span className="font-extrabold">Identidad</span>
            </h1>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={avatar || '/avatar-default.png'}
                alt="Foto de perfil"
                className="size-9 rounded-full border-2 border-white/70 object-cover"
              />
              <BadgeCheck className="absolute -bottom-1 -right-1 size-4 rounded-full bg-white text-brand" />
            </div>
          </div>
          <p className="mt-3 text-center text-lg font-medium text-balance">{greeting}</p>
        </div>
      ) : (
        <div className="flex items-center gap-3 px-4 pb-5 pt-5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver"
            className="rounded-lg p-1 transition active:scale-90"
          >
            <ArrowLeft className="size-7" />
          </button>
          <h1 className="flex-1 text-xl font-bold tracking-tight">{title}</h1>
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              aria-label="Actualizar"
              className="rounded-lg p-1 transition active:scale-90"
            >
              <RotateCw className="size-6" />
            </button>
          )}
        </div>
      )}
    </header>
  )
}

'use client'

import { motion } from 'framer-motion'
import {
  Briefcase,
  CalendarCheck2,
  Car,
  CreditCard,
  DollarSign,
  FileText,
  Heart,
  Trophy,
  UsersRound,
} from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { useProfile } from '@/lib/store'

const shortcuts = [
  { key: 'documentos', label: 'Documentos', Icon: CreditCard },
  { key: 'vehiculos', label: 'Vehículos', Icon: Car },
  { key: 'trabajo', label: 'Trabajo', Icon: Briefcase },
  { key: 'salud', label: 'Salud', Icon: Heart },
  { key: 'cobros', label: 'Cobros', Icon: DollarSign },
  { key: 'tramites', label: 'Trámites', Icon: FileText },
  { key: 'turnos', label: 'Turnos', Icon: CalendarCheck2 },
  { key: 'hijos', label: 'Hijos', Icon: UsersRound },
] as const

const container = {
  show: { transition: { staggerChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export function HomeScreen({ onOpenDocumentos }: { onOpenDocumentos: () => void }) {
  const profile = useProfile((s) => s.profile)

  return (
    <div className="flex flex-col">
      <AppHeader
        variant="home"
        greeting={`¡Hola ${profile.firstName}!`}
        avatar={profile.photo}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4 px-4 pb-6 pt-4"
      >
        {/* Mundial banner */}
        <motion.div
          variants={item}
          className="flex items-center gap-4 rounded-2xl bg-info p-4 text-info-foreground"
        >
          <div className="flex size-14 flex-none items-center justify-center rounded-full bg-white/60">
            <Trophy className="size-8 text-brand" />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight">Viví el Mundial 2026</p>
            <p className="text-sm opacity-80">Consultá el fixture de la Selección</p>
          </div>
        </motion.div>

        {/* Credentials status */}
        <motion.div
          variants={item}
          className="flex items-center justify-between gap-3 rounded-2xl bg-success p-4 text-success-foreground"
        >
          <p className="text-lg font-bold leading-snug text-balance">
            ¡Todas tus credenciales están al día!
          </p>
          <div className="relative flex-none">
            <div className="flex h-14 w-20 items-center gap-2 rounded-md border-2 border-current/40 bg-white/70 p-2">
              <div className="size-6 rounded-full border-2 border-current/50" />
              <div className="flex-1 space-y-1">
                <div className="h-1 rounded bg-current/40" />
                <div className="h-1 w-2/3 rounded bg-current/40" />
              </div>
            </div>
            <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[var(--success-solid)] text-white">
              ✓
            </span>
          </div>
        </motion.div>

        {/* Shortcuts */}
        <motion.h2 variants={item} className="mt-3 text-2xl font-extrabold tracking-tight">
          ¿Qué necesitás hoy?
        </motion.h2>

        <motion.div variants={container} className="grid grid-cols-4 gap-3">
          {shortcuts.map(({ key, label, Icon }) => (
            <motion.button
              key={key}
              variants={item}
              type="button"
              onClick={key === 'documentos' ? onOpenDocumentos : undefined}
              whileTap={{ scale: 0.94 }}
              className="flex flex-col items-center gap-2 rounded-2xl bg-card p-2.5 shadow-sm transition-shadow hover:shadow-md"
            >
              <Icon className="size-7 text-brand" strokeWidth={1.8} />
              <span className="text-center text-xs font-semibold text-foreground">{label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Próximo feriado */}
        <motion.div
          variants={item}
          className="mt-3 flex items-center gap-4 rounded-2xl bg-info p-4 text-info-foreground"
        >
          <div className="flex size-14 flex-none items-center justify-center rounded-xl bg-white/70">
            <CalendarCheck2 className="size-8 text-brand" />
          </div>
          <div>
            <p className="text-sm opacity-80">Próximo feriado</p>
            <p className="text-lg font-bold leading-tight">9 de julio</p>
            <p className="text-sm opacity-80">Día de la Independencia.</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

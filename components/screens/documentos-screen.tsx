'use client'

import { motion } from 'framer-motion'
import { ChevronUp, CreditCard, Info } from 'lucide-react'
import { AppHeader } from '@/components/app-header'

export function DocumentosScreen({
  onBack,
  onViewDni,
  onEdit,
}: {
  onBack: () => void
  onViewDni: () => void
  onEdit: () => void
}) {
  return (
    <div className="flex flex-col">
      <AppHeader variant="page" title="Documentos" onBack={onBack} />

      <div className="px-4 py-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-2xl bg-card shadow-sm"
        >
          {/* Card header */}
          <div className="flex items-center gap-3 p-4">
            <div className="flex size-11 flex-none items-center justify-center rounded-lg border-2 border-brand/25 text-brand">
              <CreditCard className="size-6" strokeWidth={1.8} />
            </div>
            <div className="h-9 w-px bg-border" />
            <h2 className="flex-1 text-lg font-bold leading-tight">
              Documento Nacional de Identidad (DNI)
            </h2>
            <ChevronUp className="size-6 text-muted-foreground" />
          </div>

          <div className="border-t border-border p-5">
            <motion.button
              type="button"
              onClick={onViewDni}
              whileTap={{ scale: 0.97 }}
              className="w-full rounded-full bg-brand py-3.5 text-base font-bold text-brand-foreground shadow-md shadow-brand/25"
            >
              Ver DNI Digital
            </motion.button>
            <p className="mt-4 text-sm text-muted-foreground">
              Datos suministrados por{' '}
              <span className="font-semibold text-info-foreground/80">RENAPER (maqueta)</span>
            </p>
          </div>

          <div className="border-t border-border p-5">
            <p className="text-sm leading-relaxed text-foreground/80">
              Recordá que podés solicitar el DNI para vos y tus hijos y tenerlos disponibles en la
              App.
            </p>
            <motion.button
              type="button"
              onClick={onEdit}
              whileTap={{ scale: 0.97 }}
              className="mt-4 w-full rounded-full border-2 border-brand py-3 text-base font-bold text-brand"
            >
              Editar datos del DNI
            </motion.button>
          </div>

          <div className="flex items-center gap-3 border-t border-border p-5">
            <Info className="size-7 flex-none text-brand" strokeWidth={1.8} />
            <p className="text-sm font-bold text-brand">Cambié o voy a cambiar de dispositivo</p>
          </div>
        </motion.div>

        <p className="mt-5 px-2 text-center text-xs text-muted-foreground text-balance">
          Maqueta demostrativa. Los datos son ficticios y no tienen validez legal ni conexión con
          organismos oficiales.
        </p>
      </div>
    </div>
  )
}

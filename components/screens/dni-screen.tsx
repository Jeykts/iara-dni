'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Eye, QrCode, X } from 'lucide-react'
import { useState } from 'react'
import { AppHeader } from '@/components/app-header'
import { CredentialBack, CredentialFront } from '@/components/credential-card'
import { useProfile } from '@/lib/store'
import { formatUpdated } from '@/lib/format'

export function DniScreen({ onBack }: { onBack: () => void }) {
  const { profile, touch } = useProfile()
  const [side, setSide] = useState<0 | 1>(0)
  const [active, setActive] = useState(true)
  const [showQr, setShowQr] = useState(false)
  const [detail, setDetail] = useState(false)

  return (
    <div className="flex flex-col">
      <AppHeader variant="page" title="DNI Digital" onBack={onBack} onRefresh={touch} />

      <div className="px-4 py-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-2xl bg-card shadow-sm"
        >
          <div className="p-4">
            <h2 className="mb-3 text-xl font-extrabold">
              {profile.firstName} {profile.lastName}
            </h2>

            <div className="relative">
              {/* Flip card */}
              <div
                className="relative pb-2 [perspective:1600px]"
                style={{ opacity: active ? 1 : 0.4 }}
              >
              <button
                type="button"
                onClick={() => setSide((s) => (s === 0 ? 1 : 0))}
                aria-label="Girar el DNI"
                className="block w-full cursor-pointer"
              >
                <motion.div
                  className="relative aspect-[1.585/1] w-full [transform-style:preserve-3d]"
                  animate={{ rotateY: side === 0 ? 0 : 180 }}
                  transition={{ duration: 0.6, ease: [0.4, 0.1, 0.2, 1] }}
                >
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <CredentialFront profile={profile} />
                  </div>
                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <CredentialBack profile={profile} />
                  </div>
                </motion.div>
              </button>
              {!active && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-foreground/40 backdrop-blur-[2px]">
                  <span className="rounded-full bg-card px-3 py-1 text-xs font-bold text-destructive">
                    DNI desactivado
                  </span>
                </div>
              )}
              </div>

              {/* Flip indicator dots */}
              <div className="pointer-events-none absolute inset-x-0 bottom-2 z-10 flex justify-center gap-2">
              {[0, 1].map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ver ${i === 0 ? 'frente' : 'dorso'} del DNI`}
                  onClick={() => setSide(i as 0 | 1)}
                  className={`pointer-events-auto size-2.5 rounded-full transition-colors ${
                    side === i ? 'bg-brand' : 'bg-brand/30'
                  }`}
                />
              ))}
              </div>
            </div>
          </div>

          <p className="border-t border-border py-3 text-center text-sm text-muted-foreground">
            Última actualización: {formatUpdated(profile.updatedAt)}
          </p>

          {/* Action row */}
          <div className="grid grid-cols-2 border-t border-border">
            <button
              type="button"
              onClick={() => setDetail((v) => !v)}
              className="flex items-center justify-center gap-2 border-r border-border py-3.5 font-semibold text-foreground transition active:bg-muted"
            >
              <Eye className="size-5 text-brand" /> Ver detalle
            </button>
            <button
              type="button"
              onClick={() => setActive((v) => !v)}
              className="flex items-center justify-center gap-2 py-3.5 font-semibold text-foreground transition active:bg-muted"
            >
              <X className="size-5 text-brand" /> {active ? 'Desactivar DNI' : 'Activar DNI'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowQr((v) => !v)}
            className="flex w-full items-center justify-between border-t border-border px-4 py-3.5 font-semibold transition active:bg-muted"
          >
            <span className="flex items-center gap-2">
              <QrCode className="size-5 text-brand" /> Verifica código QR
            </span>
            <ChevronDown
              className={`size-5 text-muted-foreground transition-transform ${showQr ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {showQr && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-border"
              >
                <div className="flex flex-col items-center gap-2 p-5">
                  <QrPlaceholder />
                  <p className="text-center text-xs text-muted-foreground">
                    Código QR de verificación (ficticio)
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {detail && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-4 space-y-2 rounded-2xl bg-card p-4 text-sm shadow-sm"
            >
              <DetailRow label="Nombre" value={profile.firstName} />
              <DetailRow label="Apellido" value={profile.lastName} />
              <DetailRow label="Documento" value={profile.documentNumber} />
              <DetailRow label="Sexo" value={profile.sex} />
              <DetailRow label="Nacionalidad" value={profile.nationality} />
              <DetailRow label="Domicilio" value={`${profile.address}, ${profile.city}`} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-semibold text-foreground">{value}</span>
    </div>
  )
}

function QrPlaceholder() {
  // Deterministic pseudo-QR grid, decorative only.
  const cells = Array.from({ length: 21 * 21 }, (_, i) => {
    const r = Math.floor(i / 21)
    const c = i % 21
    const finder =
      (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7)
    return finder ? (r + c) % 2 === 0 : (r * 7 + c * 13) % 3 === 0
  })
  return (
    <div
      className="grid size-40 overflow-hidden rounded-md border border-border bg-white p-2"
      style={{ gridTemplateColumns: 'repeat(21, 1fr)' }}
      aria-hidden
    >
      {cells.map((on, i) => (
        <span key={i} className={on ? 'bg-foreground' : 'bg-transparent'} />
      ))}
    </div>
  )
}

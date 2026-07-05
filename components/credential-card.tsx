'use client'

import type { Profile } from '@/lib/store'
import { formatDniDate, nationalityCode } from '@/lib/format'

function Barcode() {
  // Decorative pseudo-barcode built from randomized bar widths (deterministic).
  const bars = Array.from({ length: 60 }, (_, i) => (i * 37) % 5)
  return (
    <div className="flex h-8 items-stretch gap-px overflow-hidden" aria-hidden>
      {bars.map((w, i) => (
        <span
          key={i}
          className="bg-foreground/85"
          style={{ width: `${1 + w}px`, opacity: w % 2 === 0 ? 1 : 0.6 }}
        />
      ))}
    </div>
  )
}

/** Front side using provided DNI image. */
export function CredentialFront({ profile }: { profile: Profile }) {
  return (
    <div className="relative aspect-[1.585/1] w-full overflow-hidden rounded-xl border border-black/10 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dni-front.jpeg"
        alt={`Frente del DNI de ${profile.firstName} ${profile.lastName}`}
        className="h-full w-full object-cover"
      />
    </div>
  )
}

/** Back side using provided DNI image. */
export function CredentialBack({ profile }: { profile: Profile }) {
  return (
    <div className="relative aspect-[1.585/1] w-full overflow-hidden rounded-xl border border-black/10 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/dni-back.jpeg"
        alt={`Dorso del DNI de ${profile.firstName} ${profile.lastName}`}
        className="h-full w-full object-fill"
      />
    </div>
  )
}

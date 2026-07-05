'use client'

import { motion } from 'framer-motion'
import { Camera, Check, RotateCw } from 'lucide-react'
import { useRef, useState } from 'react'
import { AppHeader } from '@/components/app-header'
import { CredentialFront } from '@/components/credential-card'
import { useProfile, type Sex } from '@/lib/store'

const nationalities = [
  'Argentina',
  'República Dominicana',
  'Brasil',
  'Chile',
  'Uruguay',
  'Paraguay',
  'Bolivia',
  'Perú',
  'Colombia',
  'Venezuela',
  'España',
]

export function EditorScreen({ onBack }: { onBack: () => void }) {
  const { profile, updateProfile, regenerateDocumentNumber } = useProfile()
  const fileRef = useRef<HTMLInputElement>(null)
  const [saved, setSaved] = useState(false)

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => updateProfile({ photo: reader.result as string })
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 1600)
  }

  return (
    <div className="flex flex-col">
      <AppHeader variant="page" title="Editar DNI" onBack={onBack} />

      <div className="px-4 py-5">
        {/* Live preview */}
        <div className="mb-5">
          <p className="mb-2 text-sm font-semibold text-muted-foreground">Vista previa en vivo</p>
          <motion.div layout className="mx-auto max-w-sm">
            <CredentialFront profile={profile} />
          </motion.div>
        </div>

        {/* Photo */}
        <div className="mb-5 flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photo || '/avatar-default.png'}
            alt="Foto de perfil actual"
            className="size-16 rounded-full border-2 border-brand/30 object-cover"
          />
          <div className="flex-1">
            <p className="font-semibold">Foto de perfil</p>
            <p className="text-sm text-muted-foreground">Elegí una imagen desde tu dispositivo</p>
          </div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-2 text-sm font-bold text-brand-foreground"
          >
            <Camera className="size-4" /> Cambiar
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            className="hidden"
          />
        </div>

        {/* Fields */}
        <div className="space-y-4 rounded-2xl bg-card p-4 shadow-sm">
          <Field label="Nombre">
            <input
              className="input"
              value={profile.firstName}
              onChange={(e) => updateProfile({ firstName: e.target.value })}
            />
          </Field>
          <Field label="Apellido">
            <input
              className="input"
              value={profile.lastName}
              onChange={(e) => updateProfile({ lastName: e.target.value })}
            />
          </Field>
          <Field label="Fecha de nacimiento">
            <input
              type="date"
              className="input"
              value={profile.birthDate}
              onChange={(e) => updateProfile({ birthDate: e.target.value })}
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Domicilio">
              <input
                className="input"
                value={profile.address}
                onChange={(e) => updateProfile({ address: e.target.value })}
              />
            </Field>
            <Field label="Localidad">
              <input
                className="input"
                value={profile.city}
                onChange={(e) => updateProfile({ city: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Nacionalidad / Lugar de nacimiento">
            <select
              className="input"
              value={profile.nationality}
              onChange={(e) => updateProfile({ nationality: e.target.value })}
            >
              {nationalities.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </Field>
          <Field label="Sexo">
            <div className="flex gap-2">
              {(['F', 'M', 'X'] as Sex[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => updateProfile({ sex: s })}
                  className={`flex-1 rounded-lg border-2 py-2 font-bold transition ${
                    profile.sex === s
                      ? 'border-brand bg-brand text-brand-foreground'
                      : 'border-border text-foreground'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Número de documento (ficticio)">
            <div className="flex gap-2">
              <input className="input flex-1 font-bold" value={profile.documentNumber} readOnly />
              <button
                type="button"
                onClick={regenerateDocumentNumber}
                className="flex items-center gap-1.5 rounded-lg border-2 border-brand px-3 text-sm font-bold text-brand"
              >
                <RotateCw className="size-4" /> Generar
              </button>
            </div>
          </Field>
        </div>

        <motion.button
          type="button"
          onClick={handleSave}
          whileTap={{ scale: 0.97 }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-base font-bold text-brand-foreground shadow-md shadow-brand/25"
        >
          {saved ? (
            <>
              <Check className="size-5" /> ¡Guardado!
            </>
          ) : (
            'Guardar cambios'
          )}
        </motion.button>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Los cambios se guardan automáticamente en este navegador.
        </p>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-foreground">{label}</span>
      {children}
    </label>
  )
}

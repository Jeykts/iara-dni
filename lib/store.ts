'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Sex = 'F' | 'M' | 'X'

export interface Profile {
  firstName: string
  lastName: string
  birthDate: string // ISO yyyy-mm-dd
  address: string
  city: string
  nationality: string
  sex: Sex
  photo: string // data URL or public path
  documentNumber: string
  procedureNumber: string
  issueDate: string
  expiryDate: string
  updatedAt: string // ISO datetime
}

interface ProfileStore {
  profile: Profile
  updateProfile: (patch: Partial<Profile>) => void
  regenerateDocumentNumber: () => void
  touch: () => void
}

// Clearly fictitious document numbers: prefixed with "99" (an unused range) so
// they can never collide with a real DNI. Purely for the mock/demo.
export function generateFakeDocumentNumber(): string {
  const n = Math.floor(90_000_000 + Math.random() * 9_999_999)
  const s = n.toString()
  return `99.${s.slice(0, 3)}.${s.slice(3, 6)}`
}

function generateProcedureNumber(): string {
  return Math.floor(100_000_000 + Math.random() * 899_999_999).toString()
}

const defaultProfile: Profile = {
  firstName: 'Jeyk Alexander',
  lastName: 'Berrondo',
  birthDate: '2007-10-23',
  address: 'Donofrio 1750',
  city: 'Ciudad de Libertad',
  nationality: 'República Dominicana',
  sex: 'M',
  photo: '/avatar-default.png',
  documentNumber: '99.141.853',
  procedureNumber: '743327526',
  issueDate: '2025-11-28',
  expiryDate: '2040-11-28',
  updatedAt: new Date().toISOString(),
}

export const useProfile = create<ProfileStore>()(
  persist(
    (set, get) => ({
      profile: defaultProfile,
      updateProfile: (patch) =>
        set({ profile: { ...get().profile, ...patch, updatedAt: new Date().toISOString() } }),
      regenerateDocumentNumber: () =>
        set({
          profile: {
            ...get().profile,
            documentNumber: generateFakeDocumentNumber(),
            procedureNumber: generateProcedureNumber(),
            updatedAt: new Date().toISOString(),
          },
        }),
      touch: () => set({ profile: { ...get().profile, updatedAt: new Date().toISOString() } }),
    }),
    { name: 'mi-identidad-demo' },
  ),
)

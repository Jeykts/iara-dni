'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BottomNav } from '@/components/bottom-nav'
import { DniScreen } from '@/components/screens/dni-screen'
import { DocumentosScreen } from '@/components/screens/documentos-screen'
import { EditorScreen } from '@/components/screens/editor-screen'
import { HomeScreen } from '@/components/screens/home-screen'

type Screen = 'home' | 'documentos' | 'dni' | 'editor'

const order: Record<Screen, number> = { home: 0, documentos: 1, dni: 2, editor: 3 }

export default function Page() {
  const [screen, setScreen] = useState<Screen>('home')
  const [dir, setDir] = useState(1)

  const go = (next: Screen) => {
    setDir(order[next] >= order[screen] ? 1 : -1)
    setScreen(next)
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col bg-background shadow-2xl sm:my-4 sm:min-h-[calc(100dvh-2rem)] sm:overflow-hidden sm:rounded-[2.5rem]">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={screen}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {screen === 'home' && <HomeScreen onOpenDocumentos={() => go('documentos')} />}
            {screen === 'documentos' && (
              <DocumentosScreen
                onBack={() => go('home')}
                onViewDni={() => go('dni')}
                onEdit={() => go('editor')}
              />
            )}
            {screen === 'dni' && <DniScreen onBack={() => go('documentos')} />}
            {screen === 'editor' && <EditorScreen onBack={() => go('documentos')} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNav active="inicio" onHome={() => go('home')} />
    </main>
  )
}

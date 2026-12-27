import { Suspense } from 'react'
import { Sidebar } from '@/components/layout/sidebar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <Suspense fallback={
        <aside style={{ width: 'var(--sidebar-width)' }} className="fixed left-0 top-0 bottom-0 bg-[rgba(255,255,255,0.04)] backdrop-blur-2xl border-r border-[rgba(255,255,255,0.08)] z-20" />
      }>
        <Sidebar />
      </Suspense>
      <main
        className="flex-1 overflow-y-auto"
        style={{ marginLeft: 'var(--sidebar-width)' }}
      >
        {children}
      </main>
    </div>
  )
}

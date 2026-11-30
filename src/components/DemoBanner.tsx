'use client'

import { useState } from 'react'
import { IS_DEMO, DEMO_ROLES } from '@/lib/demo'
import Dropdown from '@/components/ui/Dropdown'
import { loginAsDemoRole, getMe } from '@/lib/api/auth.api'
import { useAuthStore } from '@/lib/store/auth.store'
import { ROLE_ROUTES } from '@/constants/roles'

/**
 * Panel demo build only: the "Demo · sample data" mark at the top of every page,
 * with a "Switch user" dropdown beside it (2026-11-30). Picking a role signs in
 * as that seeded account straight away, from any page, signed in or not: no
 * sign-out, no sign-in panel. The rest of the mark lets clicks through.
 */
export default function DemoBanner() {
  const user = useAuthStore((s) => s.user)
  const [busy, setBusy]   = useState(false)
  const [error, setError] = useState(false)
  if (!IS_DEMO) return null

  const current = user && DEMO_ROLES.some((r) => r.key === user.role) ? user.role : ''

  const switchTo = async (role: string) => {
    if (!role || busy || role === current) return
    setBusy(true); setError(false)
    try {
      await loginAsDemoRole(role)
      // The new session's cookies are set; store the new account, then load its
      // portal fresh so no screen keeps the previous account's data.
      const me = await getMe().catch(() => null)
      if (me) useAuthStore.getState().setUser(me)
      window.location.assign(ROLE_ROUTES[role] ?? '/')
    } catch {
      setError(true)
      setBusy(false)
    }
  }

  return (
    <div
      className="pointer-events-none fixed left-1/2 z-[200] flex -translate-x-1/2 items-stretch overflow-hidden rounded-b-lg"
      style={{ top: 'env(safe-area-inset-top, 0px)', background: 'rgba(255,234,0,0.9)', fontFamily: 'var(--font-league-spartan), sans-serif' }}
    >
      <span className="flex items-center px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-black/85 sm:text-[11px]">
        {error ? 'Switch failed, try again' : busy ? 'Switching…' : 'Demo · sample data'}
      </span>
      <div className="pointer-events-auto border-l border-black/15">
        <Dropdown
          aria-label="Switch demo user"
          value={current}
          disabled={busy}
          onChange={(e) => switchTo(e.target.value)}
          className="h-full min-h-[22px] bg-transparent py-0.5 pl-2 text-[11px] font-semibold text-black/85 outline-none sm:text-[12px]"
        >
          <option value="" disabled>{user ? 'Switch user' : 'Sign in as…'}</option>
          {DEMO_ROLES.map((r) => (
            <option key={r.key} value={r.key}>{r.label}</option>
          ))}
        </Dropdown>
      </div>
    </div>
  )
}

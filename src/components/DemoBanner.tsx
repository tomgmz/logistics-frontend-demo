import { IS_DEMO } from '@/lib/demo'

/**
 * Panel demo build only: a small mark at the top of every page so nobody takes
 * the demo for the live system. Click-through (pointer-events-none) so it never
 * blocks a header button underneath it; safe-area aware for iPhone notches.
 */
export default function DemoBanner() {
  if (!IS_DEMO) return null
  return (
    <div
      aria-label="Demo, sample data"
      className="pointer-events-none fixed left-1/2 z-[200] -translate-x-1/2 rounded-b-lg px-3 py-0.5
        text-[10px] font-semibold uppercase tracking-[0.12em] text-black/85 sm:text-[11px]"
      style={{ top: 'env(safe-area-inset-top, 0px)', background: 'rgba(255,234,0,0.85)', fontFamily: 'var(--font-league-spartan), sans-serif' }}
    >
      Demo · sample data
    </div>
  )
}

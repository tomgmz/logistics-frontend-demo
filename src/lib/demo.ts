/**
 * Panel demo build (2026-11-30, docs/demo/panel-demo.md).
 *
 * Only the demo web (demo.8338logistics.delivery) is built with
 * NEXT_PUBLIC_DEMO_MODE=1. It talks to the demo API, which uses the TEST
 * database, never production. In that build only: a "Demo, sample data" mark on
 * every page, a "Sign in as" role list in the sign-in modal, and no indexing.
 *
 * The accounts' password is never sent to the browser: the role list posts a
 * role key to /api/auth/demo-login, which holds DEMO_PASSWORD on the server.
 */
export const IS_DEMO = process.env.NEXT_PUBLIC_DEMO_MODE === '1'

export interface DemoRole {
  key:   string
  label: string
  hint:  string
}

/** In the order the story is told: the client books, the office approves and assigns. */
export const DEMO_ROLES: DemoRole[] = [
  { key: 'client',             label: 'Client',                  hint: 'Books deliveries and follows the truck' },
  { key: 'general_manager',    label: 'General Manager',         hint: 'Approves bookings' },
  { key: 'operations_manager', label: 'Operations Manager',      hint: 'Chooses the vehicle and driver' },
  { key: 'fleet_manager',      label: 'Fleet Manager',           hint: 'Vehicles, inspections and service' },
  { key: 'admin',              label: 'Company Administrator',   hint: 'Runs the whole company side' },
  { key: 'it_admin',           label: 'IT Administrator',        hint: 'Accounts, access and system logs' },
]

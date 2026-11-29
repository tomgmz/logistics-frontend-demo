import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import {
  API_URL,
  accessTokenCookieOptions,
  refreshTokenCookieOptions,
  getForwardHeaders,
  handleError,
} from '../_proxy'
import { setTokenCookie, withoutTokens } from '@/lib/server/token-cookies'

/**
 * Panel demo only: sign in as one of the seeded TEST-database accounts by role.
 * Answers 404 unless the server runs with DEMO_MODE=1, so the production web
 * never has this route. The password lives in DEMO_PASSWORD (server only); the
 * browser sends just the role key. The sign-in itself is the normal
 * /auth/login, so the API applies every usual check.
 *
 * The emails are the seed's fixed addresses (seed-scenarios.mjs --e2e --demo):
 * the first active account of each kind.
 */
const DEMO_EMAILS: Record<string, string> = {
  client:             '8338logisticsservice+seed.client001@gmail.com',
  general_manager:    '8338logisticsservice+seed.gm001@gmail.com',
  operations_manager: '8338logisticsservice+seed.ops001@gmail.com',
  fleet_manager:      '8338logisticsservice+seed.fleet001@gmail.com',
  admin:              '8338logisticsservice+seed.admin001@gmail.com',
  it_admin:           '8338logisticsservice+seed.it001@gmail.com',
}

export async function POST(req: NextRequest) {
  const password = process.env.DEMO_PASSWORD
  if (process.env.DEMO_MODE !== '1' || !password) {
    return NextResponse.json({ status: 'error', message: 'Not found' }, { status: 404 })
  }
  try {
    const body = await req.json().catch(() => ({}))
    const role = typeof body?.role === 'string' ? body.role : ''
    const email = Object.prototype.hasOwnProperty.call(DEMO_EMAILS, role) ? DEMO_EMAILS[role] : null
    if (!email) {
      return NextResponse.json({ status: 'error', message: 'Unknown demo role' }, { status: 400 })
    }

    const { data } = await axios.post(`${API_URL}/auth/login`, {
      email, password, platform: 'web', device_info: 'Panel demo',
    }, { headers: await getForwardHeaders(req) })

    const res = NextResponse.json(withoutTokens(data))
    await setTokenCookie(res, 'access_token',  data.data.accessToken,  accessTokenCookieOptions)
    await setTokenCookie(res, 'refresh_token', data.data.refreshToken, refreshTokenCookieOptions)
    return res
  } catch (error: unknown) {
    return handleError(error)
  }
}

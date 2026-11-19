import 'dotenv/config'

const {
  NODE_ENV = 'development',
  PORT = 5000,
  MONGODB_URI,
  ADMIN_PASSWORD,
  JWT_SECRET,
  CORS_ORIGIN = '',
} = process.env

const problems = []
if (!MONGODB_URI) problems.push('MONGODB_URI is missing')
if (!ADMIN_PASSWORD) problems.push('ADMIN_PASSWORD is missing')
if (!JWT_SECRET) problems.push('JWT_SECRET is missing')
if (ADMIN_PASSWORD && ADMIN_PASSWORD.length < 8) problems.push('ADMIN_PASSWORD needs at least 8 characters')
if (JWT_SECRET && JWT_SECRET.length < 16) problems.push('JWT_SECRET needs at least 16 characters')
if (/change[-_ ]?me/i.test(`${ADMIN_PASSWORD}${JWT_SECRET}`)) problems.push('Replace the "change-me" placeholders in your .env')

if (problems.length) {
  console.error('\nConfiguration error:\n - ' + problems.join('\n - ') + '\nSee backend/.env.example\n')
  process.exit(1)
}

export const env = {
  isProd: NODE_ENV === 'production',
  port: Number(PORT) || 5000,
  mongoUri: MONGODB_URI,
  adminPassword: ADMIN_PASSWORD,
  jwtSecret: JWT_SECRET,
  // Comma separated list of website URLs allowed to call this API, e.g. https://khushi.vercel.app
  corsOrigins: CORS_ORIGIN.split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean),
}

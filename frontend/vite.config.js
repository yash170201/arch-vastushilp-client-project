import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Headers that make browsers treat the site more safely. The same values should
// be set on the production web server (see SECURITY.md in the project root).
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
}

// Content Security Policy: the browser only loads scripts, images and data from
// the places listed here, which blunts script injection. It is added to the
// built site only (the dev server needs inline scripts for hot reloading).
function contentSecurityPolicy(apiOrigin) {
  return [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    // Project photos come from the API (or Cloudinary in production). Add any
    // other site your photos are hosted on to img-src.
    `img-src 'self' data: ${apiOrigin} https://images.unsplash.com https://res.cloudinary.com`,
    `connect-src 'self' ${apiOrigin}`,
    'frame-src https://www.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const apiUrl = env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'
  const apiOrigin = new URL(apiUrl).origin

  return {
    plugins: [
      react(),
      {
        name: 'add-content-security-policy',
        apply: 'build',
        transformIndexHtml() {
          return [
            {
              tag: 'meta',
              attrs: {
                'http-equiv': 'Content-Security-Policy',
                content: contentSecurityPolicy(apiOrigin),
              },
              injectTo: 'head-prepend',
            },
          ]
        },
      },
    ],
    server: { headers: securityHeaders },
    preview: { headers: securityHeaders },
  }
})

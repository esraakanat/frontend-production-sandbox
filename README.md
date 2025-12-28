

## Environment Configuration

### Setup

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Update `.env.local` with your local configuration values.

### Environment Variables

- `NEXT_PUBLIC_API_URL`: The base URL for API requests
- `NEXT_PUBLIC_ENV`: Environment name (development, staging, production)

### Important Notes

**Why `NEXT_PUBLIC_` prefix?**
- In Next.js, only environment variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Variables without this prefix are only available on the server-side
- This is a security feature to prevent accidental exposure of sensitive server-side variables

**What must never be stored in frontend env files?**
- Secret API keys or tokens
- Database credentials
- Private keys or certificates
- Any sensitive authentication secrets
- Only use `NEXT_PUBLIC_` for values that are safe to expose in the browser

**How dev / staging / production environments differ:**
- **Development**: Uses `.env.local` with local API endpoints (e.g., `http://localhost:3000/api`)
  - Note: A mock API route (`/app/api/analytics`) is included for local testing only
  - In production, this mock route should be removed and the app connects to external APIs
- **Staging**: Uses environment variables set in the hosting platform, pointing to staging API
- **Production**: Uses environment variables set in the hosting platform, pointing to production API
- Each environment should have different API URLs and potentially different feature flags

## Dashboard API Integration

The dashboard connects to an external API endpoint via `NEXT_PUBLIC_API_URL`. 

**For Local Development:**
- A mock API route is available at `/api/analytics` for testing purposes
- Set `NEXT_PUBLIC_API_URL=http://localhost:3000/api` in `.env.local` to use the mock endpoint
- The mock route is development-only and should not be deployed to production

**For Production:**
- Set `NEXT_PUBLIC_API_URL` to your actual API endpoint
- Remove or disable the mock API route (`app/api/analytics/route.js`)
- The code in `lib/api.js` is production-ready and connects to external APIs



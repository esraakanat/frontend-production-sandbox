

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
- **Staging**: Uses environment variables set in the hosting platform, pointing to staging API
- **Production**: Uses environment variables set in the hosting platform, pointing to production API
- Each environment should have different API URLs and potentially different feature flags



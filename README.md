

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

## Authentication Flows

This project implements production-ready authentication flows:

- **Email/Phone Verification** (`/verify`): Verifies user accounts via token from email/SMS
- **Forgot Password** (`/forgot-password`): Allows users to request password reset via email
- **Reset Password** (`/reset-password`): Enables users to set a new password using a reset token

All flows include proper error handling, loading states, and user feedback.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables (see Environment Configuration above)

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Written Questions & Answers

### 1. How do these flows behave differently in Development, Staging, and Production?

**Development:**
- Uses mock API routes (`/app/api/*`) for local testing
- Environment variables loaded from `.env.local`
- API URL typically points to `http://localhost:3000/api`
- More verbose error messages and debugging information
- Mock endpoints accept any token for testing purposes
- Hot reloading enabled for faster development iteration

**Staging:**
- Connects to staging API endpoints via `NEXT_PUBLIC_API_URL`
- Environment variables set in hosting platform (e.g., Vercel, Netlify)
- Uses staging database and services
- May include additional logging and monitoring
- Token validation uses staging authentication service
- Allows testing with production-like data without affecting real users

**Production:**
- Connects to production API endpoints
- Environment variables securely managed by hosting platform
- Mock API routes are disabled/removed
- Minimal error messages to users (security best practice)
- Strict token validation and expiration checks
- Optimized builds with code splitting and minification
- Error tracking and monitoring enabled (e.g., Sentry)
- Rate limiting and security headers enforced

**Key Differences:**
- **API Endpoints**: Development uses mocks, staging/production use real APIs
- **Error Handling**: Development shows detailed errors, production shows generic messages
- **Token Validation**: Development is lenient, production is strict
- **Performance**: Production includes optimizations not present in development

### 2. What frontend mistakes commonly break CI/CD pipelines?

**Common Mistakes:**

1. **Missing Environment Variables:**
   - Forgetting to configure environment variables in CI/CD platform
   - Using hardcoded values instead of environment variables
   - Not setting `NEXT_PUBLIC_*` variables correctly for build-time access

2. **Build Errors:**
   - TypeScript/ESLint errors that pass locally but fail in CI
   - Missing dependencies in `package.json`
   - Version mismatches between local and CI environments
   - Import errors from missing files or incorrect paths

3. **Environment-Specific Code:**
   - Using `process.env` without proper fallbacks
   - Accessing browser-only APIs during server-side rendering
   - Not handling missing environment variables gracefully

4. **Git Issues:**
   - Large files committed to repository
   - Missing `.gitignore` entries (e.g., `node_modules`, `.env.local`)
   - Merge conflicts not resolved before pushing

5. **Dependency Issues:**
   - Lock file (`package-lock.json` or `yarn.lock`) out of sync
   - Security vulnerabilities in dependencies
   - Incompatible package versions

6. **Code Quality:**
   - ESLint/Prettier errors
   - TypeScript compilation errors
   - Failing unit tests or type checks

7. **Build Configuration:**
   - Incorrect `next.config.js` settings
   - Missing build scripts in `package.json`
   - Incorrect output directory configuration

**Prevention Strategies:**
- Run `npm run build` locally before pushing
- Use pre-commit hooks (Husky) to catch errors early
- Ensure CI/CD environment matches production
- Keep dependencies updated and lock files committed
- Use TypeScript strict mode and proper error handling

### 3. How do you protect frontend code from backend API changes?

**Strategies:**

1. **API Abstraction Layer:**
   - Create a centralized API utility (`lib/api.js`) that encapsulates all API calls
   - Use consistent function signatures that don't change when backend changes
   - Implement adapter pattern to transform backend responses to frontend models

2. **Type Safety:**
   - Use TypeScript interfaces/types for API request/response structures
   - Define types separately from implementation for easier updates
   - Use type guards to validate API responses at runtime

3. **Versioning:**
   - Implement API versioning (`/api/v1/`, `/api/v2/`)
   - Support multiple API versions during transition periods
   - Gradually migrate to new versions

4. **Error Handling:**
   - Implement comprehensive error handling for unexpected API responses
   - Validate API responses before using them
   - Use try-catch blocks and fallback values

5. **Response Validation:**
   - Validate API responses using libraries like Zod or Yup
   - Check for required fields before accessing them
   - Provide default values for optional fields

6. **Documentation:**
   - Maintain API contract documentation
   - Use OpenAPI/Swagger for API specifications
   - Document breaking changes and migration paths

7. **Testing:**
   - Write integration tests for API calls
   - Use mock data that matches expected API structure
   - Test error scenarios and edge cases

**Example from this project:**
```javascript
// lib/api.js - Centralized API calls with error handling
export async function fetchAnalytics(params = {}) {
  // Validates API_URL before making request
  // Handles errors gracefully
  // Returns consistent data structure
}
```

### 4. How should tokens be handled safely in frontend authentication flows?

**Security Best Practices:**

1. **Token Storage:**
   - **Never store tokens in localStorage** - vulnerable to XSS attacks
   - **Never store tokens in cookies without httpOnly flag** - vulnerable to XSS
   - **Use httpOnly cookies** for sensitive tokens (server-side only)
   - **Use sessionStorage** for temporary tokens (cleared on tab close)
   - **Consider using secure, httpOnly cookies** managed by backend

2. **Token Transmission:**
   - Always use HTTPS in production
   - Send tokens in Authorization header, not URL parameters
   - Avoid logging tokens in console or error messages
   - Use POST requests for token submission (not GET)

3. **Token Validation:**
   - Validate token format before sending to backend
   - Check token expiration on frontend (but always verify on backend)
   - Handle invalid/expired tokens gracefully
   - Clear tokens immediately on logout

4. **URL Parameters (Query Strings):**
   - **For one-time tokens** (verification, password reset): Extract from URL immediately
   - **Never store tokens from URL in localStorage/sessionStorage**
   - **Clear tokens from URL** after extraction (using `router.replace()` without query params)
   - **Use tokens immediately** - don't leave them in browser history

5. **Implementation in This Project:**
   ```javascript
   // ✅ Good: Extract token from URL and use immediately
   const token = searchParams.get('token');
   await verifyToken(token);
   router.replace('/login'); // Remove token from URL
   
   // ❌ Bad: Storing token in localStorage
   localStorage.setItem('token', token);
   ```

6. **Additional Security Measures:**
   - Implement CSRF protection for state-changing operations
   - Use short-lived tokens with refresh token pattern
   - Implement token rotation for sensitive operations
   - Monitor for token leakage in error messages or logs
   - Use Content Security Policy (CSP) headers

7. **Error Handling:**
   - Don't expose token details in error messages
   - Log security events (failed token validation) server-side
   - Implement rate limiting for token validation attempts

**Key Principle:**
Tokens should be treated as sensitive credentials. Minimize their exposure, use them immediately, and never store them insecurely. The backend should always be the source of truth for token validation.


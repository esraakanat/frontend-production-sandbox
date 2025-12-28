import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-black dark:text-zinc-50">
            Frontend Production Sandbox
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Production-ready frontend features with authentication flows and API integration
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dashboard */}
          <Link
            href="/dashboard"
            className="block p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-zinc-200 dark:border-zinc-800"
          >
            <div className="text-3xl mb-3">📊</div>
            <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
              Dashboard
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Analytics dashboard with filters and API integration
            </p>
          </Link>

          {/* Login */}
          <Link
            href="/login"
            className="block p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-zinc-200 dark:border-zinc-800"
          >
            <div className="text-3xl mb-3">🔐</div>
            <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
              Login
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              User login page (placeholder)
            </p>
          </Link>

          {/* Forgot Password */}
          <Link
            href="/forgot-password"
            className="block p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-zinc-200 dark:border-zinc-800"
          >
            <div className="text-3xl mb-3">🔑</div>
            <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
              Forgot Password
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Request password reset via email
            </p>
          </Link>

          {/* Reset Password */}
          <Link
            href="/reset-password?token=test-token-123"
            className="block p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-zinc-200 dark:border-zinc-800"
          >
            <div className="text-3xl mb-3">🔄</div>
            <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
              Reset Password
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Reset password with token (example token included)
            </p>
          </Link>

          {/* Email Verification */}
          <Link
            href="/verify?token=test-token-123"
            className="block p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-zinc-200 dark:border-zinc-800"
          >
            <div className="text-3xl mb-3">✅</div>
            <h2 className="text-xl font-semibold mb-2 text-black dark:text-zinc-50">
              Email Verification
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              Verify email/phone with token (example token included)
            </p>
          </Link>
        </div>

        <div className="mt-12 p-6 bg-zinc-100 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
          <h3 className="text-lg font-semibold mb-3 text-black dark:text-zinc-50">
            Quick Links
          </h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              href="/dashboard"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              /dashboard
            </Link>
            <Link
              href="/login"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              /login
            </Link>
            <Link
              href="/forgot-password"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              /forgot-password
            </Link>
            <Link
              href="/reset-password?token=test"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              /reset-password?token=test
            </Link>
            <Link
              href="/verify?token=test"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              /verify?token=test
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

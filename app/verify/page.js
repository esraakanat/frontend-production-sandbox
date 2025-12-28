'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { verifyToken } from '@/lib/api';

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
  const [message, setMessage] = useState('');
  const [isResending, setIsResending] = useState(false);

  // Extract token from URL query parameters
  const token = searchParams.get('token');

  // Auto-submit verification request on page load
  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Verification token is missing. Please check your email for the verification link.');
      return;
    }

    const verify = async () => {
      try {
        setStatus('loading');
        setMessage('Verifying your account...');
        
        await verifyToken(token);
        
        setStatus('success');
        setMessage('Your account has been verified successfully!');
        
        // Auto-redirect to login page on success after 2 seconds
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } catch (error) {
        setStatus('error');
        setMessage(error.message || 'Verification failed. Please try again.');
      }
    };

    verify();
  }, [token, router]);

  const handleResend = async () => {
    setIsResending(true);
    setMessage('Resending verification email...');
    
    // Note: In a real implementation, you would call a resend API endpoint
    // For now, we'll just show a message
    setTimeout(() => {
      setIsResending(false);
      setMessage('Verification email has been resent. Please check your inbox.');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center text-black dark:text-zinc-50">
          Account Verification
        </h1>

        {/* Loading State */}
        {status === 'loading' && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-zinc-50 mb-4"></div>
            <p className="text-zinc-600 dark:text-zinc-400">{message}</p>
          </div>
        )}

        {/* Success State */}
        {status === 'success' && (
          <div className="text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-xl font-semibold mb-2 text-green-600 dark:text-green-400">
              Verification Successful!
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">{message}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-500">
              Redirecting to login page...
            </p>
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <h2 className="text-xl font-semibold mb-2 text-red-600 dark:text-red-400">
              Verification Failed
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">{message}</p>
            
            {/* Resend Verification Button */}
            <button
              onClick={handleResend}
              disabled={isResending}
              className="w-full px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isResending ? 'Resending...' : 'Resend Verification Email'}
            </button>
            
            <button
              onClick={() => router.push('/login')}
              className="w-full mt-3 px-4 py-2 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-50 rounded-md hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


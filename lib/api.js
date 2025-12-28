/**
 * API utility functions
 * All API calls use environment variables for configuration
 * This connects to an external API endpoint specified in NEXT_PUBLIC_API_URL
 * 
 * Note: For local development, a mock API route may be used for testing.
 * In production, this should connect to the actual external API.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Fetch analytics data with query parameters
 * @param {Object} params - Query parameters (time, category, status)
 * @returns {Promise<Object>} Analytics data
 * @throws {Error} If API_URL is not configured or API request fails
 */
export async function fetchAnalytics(params = {}) {
  if (!API_URL) {
    throw new Error('API URL is not configured. Please set NEXT_PUBLIC_API_URL in your environment variables.');
  }

  const queryParams = new URLSearchParams();
  
  if (params.time) queryParams.append('time', params.time);
  if (params.category) queryParams.append('category', params.category);
  if (params.status) queryParams.append('status', params.status);

  const url = `${API_URL}/analytics${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Verify email/phone with token
 * @param {string} token - Verification token from URL
 * @returns {Promise<Object>} Verification result
 * @throws {Error} If API_URL is not configured or API request fails
 */
export async function verifyToken(token) {
  if (!API_URL) {
    throw new Error('API URL is not configured. Please set NEXT_PUBLIC_API_URL in your environment variables.');
  }

  if (!token) {
    throw new Error('Verification token is required');
  }

  const response = await fetch(`${API_URL}/auth/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ token }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Verification failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Request password reset
 * @param {string} email - User email address
 * @returns {Promise<Object>} Request result
 * @throws {Error} If API_URL is not configured or API request fails
 */
export async function requestPasswordReset(email) {
  if (!API_URL) {
    throw new Error('API URL is not configured. Please set NEXT_PUBLIC_API_URL in your environment variables.');
  }

  if (!email) {
    throw new Error('Email is required');
  }

  const response = await fetch(`${API_URL}/auth/password-reset-request`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Confirm password reset with token
 * @param {string} token - Reset token from URL
 * @param {string} password - New password
 * @returns {Promise<Object>} Reset result
 * @throws {Error} If API_URL is not configured or API request fails
 */
export async function confirmPasswordReset(token, password) {
  if (!API_URL) {
    throw new Error('API URL is not configured. Please set NEXT_PUBLIC_API_URL in your environment variables.');
  }

  if (!token) {
    throw new Error('Reset token is required');
  }

  if (!password) {
    throw new Error('Password is required');
  }

  const response = await fetch(`${API_URL}/auth/password-reset-confirm`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ token, password }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Reset failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data;
}


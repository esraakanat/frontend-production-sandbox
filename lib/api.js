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


/**
 * Mock API route for email/phone verification (development only)
 */
import { NextResponse } from 'next/server';

export async function POST(request) {
  if (process.env.NEXT_PUBLIC_ENV === 'production') {
    return NextResponse.json(
      { error: 'Mock endpoint not available in production' },
      { status: 404 }
    );
  }

  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { error: 'Token is required' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock: accept any token for testing
    // In production, this would validate the token
    if (token === 'invalid-token') {
      return NextResponse.json(
        { error: 'Invalid or expired verification token' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Account verified successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}


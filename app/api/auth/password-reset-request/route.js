/**
 * Mock API route for password reset request (development only)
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
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock: always return success
    return NextResponse.json({
      success: true,
      message: 'Password reset email sent',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}


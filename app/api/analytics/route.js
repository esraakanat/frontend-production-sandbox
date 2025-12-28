/**
 * Mock API route for local development and testing
 * This is a development-only endpoint for testing the dashboard
 * In production, this should be removed and the app should connect to an external API
 * 
 * Note: This file is included for local testing purposes only.
 * The production code in lib/api.js connects to external APIs via NEXT_PUBLIC_API_URL
 */
import { NextResponse } from 'next/server';

export async function GET(request) {
  // Only allow in development
  if (process.env.NEXT_PUBLIC_ENV === 'production') {
    return NextResponse.json(
      { error: 'Mock endpoint not available in production' },
      { status: 404 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const time = searchParams.get('time');
    const category = searchParams.get('category');
    const status = searchParams.get('status');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock data based on filters
    const mockData = {
      metrics: {
        'Total Users': 1250,
        'Active Sessions': 342,
        'Revenue': 45230,
      },
      data: [
        {
          id: 1,
          category: category || 'default',
          status: status || 'active',
          time: time || 'all',
          value: 100,
        },
        {
          id: 2,
          category: category || 'premium',
          status: status || 'active',
          time: time || 'all',
          value: 250,
        },
        {
          id: 3,
          category: category || 'standard',
          status: status || 'pending',
          time: time || 'all',
          value: 150,
        },
      ],
      filters: {
        time: time || null,
        category: category || null,
        status: status || null,
      },
      timestamp: new Date().toISOString(),
    };

    // Filter data based on query parameters
    let filteredData = mockData.data;
    
    if (category) {
      filteredData = filteredData.filter(item => 
        item.category.toLowerCase().includes(category.toLowerCase())
      );
    }
    
    if (status) {
      filteredData = filteredData.filter(item => 
        item.status === status
      );
    }

    // Adjust metrics based on filters
    if (time === 'today') {
      mockData.metrics['Total Users'] = 450;
      mockData.metrics['Active Sessions'] = 120;
    } else if (time === 'week') {
      mockData.metrics['Total Users'] = 850;
      mockData.metrics['Active Sessions'] = 220;
    } else if (time === 'month') {
      mockData.metrics['Total Users'] = 1100;
      mockData.metrics['Active Sessions'] = 300;
    }

    return NextResponse.json({
      ...mockData,
      data: filteredData,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}


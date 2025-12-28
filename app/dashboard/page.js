'use client';

import { useState, useEffect } from 'react';
import { fetchAnalytics } from '@/lib/api';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    time: '',
    category: '',
    status: '',
  });

  // Fetch data when filters change
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await fetchAnalytics(filters);
        setData(result);
      } catch (err) {
        setError(err.message || 'Failed to load analytics data');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-black dark:text-zinc-50">
          Analytics Dashboard
        </h1>

        {/* Filters */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">
            Filters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                Time
              </label>
              <select
                value={filters.time}
                onChange={(e) => handleFilterChange('time', e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              >
                <option value="">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              >
                <option value="">All Categories</option>
                <option value="default">Default</option>
                <option value="premium">Premium</option>
                <option value="standard">Standard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-800 text-black dark:text-zinc-50"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-zinc-600 dark:text-zinc-400">
                Loading analytics data...
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-4">
              <h3 className="text-red-800 dark:text-red-400 font-semibold mb-2">
                Error
              </h3>
              <p className="text-red-600 dark:text-red-300">{error}</p>
            </div>
          )}

          {!loading && !error && (() => {
            // Check if data is empty
            const hasNoData = !data || 
              (data && !data.metrics && (!data.data || (Array.isArray(data.data) && data.data.length === 0))) ||
              (data && data.data && Array.isArray(data.data) && data.data.length === 0 && (!data.metrics || Object.keys(data.metrics).length === 0));

            if (hasNoData) {
              return (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="text-6xl mb-4 text-zinc-300 dark:text-zinc-700">
                    📊
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-zinc-800 dark:text-zinc-200">
                    No Data Available
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-center max-w-md">
                    No data found for the selected filters. Try adjusting your filters or check back later.
                  </p>
                </div>
              );
            }

            // Render data if available
            return (
              <div>
                <h2 className="text-xl font-semibold mb-4 text-black dark:text-zinc-50">
                  Analytics Data
                </h2>
                
                {/* Render KPIs if data has metrics */}
                {data.metrics && Object.keys(data.metrics).length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {Object.entries(data.metrics).map(([key, value]) => (
                      <div
                        key={key}
                        className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4"
                      >
                        <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                          {key}
                        </div>
                        <div className="text-2xl font-bold text-black dark:text-zinc-50">
                          {typeof value === 'number' ? value.toLocaleString() : value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Render raw data if available */}
                {data.data && Array.isArray(data.data) && data.data.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                      Data ({data.data.length} {data.data.length === 1 ? 'item' : 'items'})
                    </h3>
                    <pre className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4 overflow-auto text-sm text-zinc-800 dark:text-zinc-200">
                      {JSON.stringify(data.data, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Fallback: render entire data object if structure is different */}
                {!data.metrics && (!data.data || (Array.isArray(data.data) && data.data.length === 0)) && (
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold mb-2 text-black dark:text-zinc-50">
                      Raw Data
                    </h3>
                    <pre className="bg-zinc-50 dark:bg-zinc-800 rounded-lg p-4 overflow-auto text-sm text-zinc-800 dark:text-zinc-200">
                      {JSON.stringify(data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}


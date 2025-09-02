import React from 'react';

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4'
  };
  
  return (
    <div className="flex items-center justify-center p-8">
      <div className={`animate-spin rounded-full border-b-2 border-t-transparent border-blue-600 ${sizeClasses[size]}`}></div>
    </div>
  );
}

export function LoadingCard() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse border border-gray-100">
      {/* Featured image placeholder */}
      <div className="h-48 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg mb-4"></div>
      
      <div className="h-6 bg-gradient-to-r from-blue-100 to-indigo-100 rounded mb-4"></div>
      <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded mb-2"></div>
      <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded mb-2"></div>
      <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded w-2/3"></div>
      
      <div className="mt-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="h-6 w-20 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full"></div>
          <div className="h-6 w-24 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full"></div>
        </div>
        <div className="h-8 w-32 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg"></div>
      </div>
    </div>
  );
}

export function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-8 bg-gradient-to-r from-blue-100 to-indigo-100 rounded w-1/3"></div>
      <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded w-3/4"></div>
      <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded w-1/2"></div>
      <div className="h-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded"></div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PostForm } from '@/components/post-form';
import { PostFormData } from '@/lib/validations';
import { useAuth } from '@/components/auth-provider';
import { supabase } from '@/lib/supabase';

export default function CreatePostPage() {
  const { user, loading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="animate-pulse">
            <div className="h-8 bg-gradient-to-r from-blue-100 to-indigo-100 rounded w-1/3 mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded w-3/4"></div>
              <div className="h-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded w-1/2"></div>
              <div className="h-10 bg-gradient-to-r from-blue-100 to-indigo-100 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  const handleSubmit = async (data: PostFormData) => {
    try {
      setIsLoading(true);
      
      // Get the current session to include the auth token
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;
      
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create post');
      }
      
      const newPost = await response.json();
      router.push(`/posts/${newPost.id}`);
    } catch (error) {
      console.error('Create post error:', error);
      alert(error instanceof Error ? error.message : 'Failed to create post');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Create New Post</h1>
          <p className="text-gray-600">Share your thoughts with the world</p>
        </div>
        <PostForm
          onSubmit={handleSubmit}
          submitLabel="Publish Post"
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { Post } from '@/lib/supabase';
import { PostCard } from '@/components/post-card';
import { LoadingCard } from '@/components/ui/loading';
import { ErrorMessage } from '@/components/ui/error-message';
import { DeleteConfirmation } from '@/components/delete-confirmation';
import { useAuth } from '@/components/auth-provider';

export default function HomePage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    post: Post | null;
  }>({ isOpen: false, post: null });
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/posts');
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      
      const postsData = await response.json();
      setPosts(postsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeleteClick = (post: Post) => {
    setDeleteModal({ isOpen: true, post });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.post) return;
    
    try {
      setIsDeleting(true);
      const response = await fetch(`/api/posts/${deleteModal.post.id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete post');
      }
      
      // Remove the post from the local state
      setPosts(posts.filter(post => post.id !== deleteModal.post!.id));
      setDeleteModal({ isOpen: false, post: null });
    } catch (err) {
      console.error('Delete error:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete post');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, post: null });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 max-w-3xl">
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">Welcome to BlogHub</h1>
          <p className="text-xl text-indigo-200">Discover amazing stories and insights</p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full max-w-7xl">
          {[...Array(6)].map((_, i) => (
            <LoadingCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ErrorMessage message={error} onRetry={fetchPosts} />
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Welcome to BlogHub</h1>
            <p className="text-xl text-gray-600">Discover amazing stories and insights</p>
          </div>
          
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-6">No posts yet. Be the first to write one!</p>
              <a
                href={user ? "/posts/create" : "/login"}
                className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-colors"
              >
                {user ? "Write Your First Post" : "Login to Write Post"}
              </a>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onDelete={() => handleDeleteClick(post)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <DeleteConfirmation
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        postTitle={deleteModal.post?.title || ''}
        isDeleting={isDeleting}
      />
    </>
  );
}

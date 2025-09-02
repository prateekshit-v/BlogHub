import React from "react";
import Link from "next/link";
import { Post } from "@/lib/supabase";
import { Calendar, User, Edit, Trash2, PenTool } from "lucide-react"; // Added PenTool import
import { useAuth } from "./auth-provider";

interface PostCardProps {
  post: Post;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export function PostCard({ post, onDelete, showActions = true }: PostCardProps) {
  const { user } = useAuth();
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength).trim() + '...';
  };

  // Check if current user is the author of the post
  const isAuthor = user?.id === post.author_id;

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-100 dark:hover:border-blue-800 group transform hover:-translate-y-1">
      {/* Featured Image Placeholder */}
      <div className="h-48 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center">
        <div className="text-blue-600 dark:text-blue-400 opacity-60 group-hover:opacity-80 transition-opacity">
          <PenTool className="h-12 w-12" />
        </div>
      </div>
      
      <div className="p-6">
        <Link href={`/posts/${post.id}`}>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer group-hover:translate-x-1 transition-transform">
            {post.title}
          </h2>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3">
          {truncateContent(post.content)}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center space-x-4">
}
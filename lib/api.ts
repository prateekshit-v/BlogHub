import { supabase, Post } from './supabase';

export class BlogAPI {
  static async getAllPosts(): Promise<Post[]> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch posts: ${error.message}`);
    }

    return data || [];
  }

  static async getPostById(id: string): Promise<Post | null> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Post not found
      }
      throw new Error(`Failed to fetch post: ${error.message}`);
    }

    return data;
  }

  static async createPost(postData: Omit<Post, 'id' | 'created_at' | 'updated_at'>, accessToken?: string): Promise<Post> {
    // Use the user's access token to respect RLS policies
    let client = supabase;
    if (accessToken) {
      // Create a new client instance with the access token
      const { createClient } = await import('@supabase/supabase-js');
      client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      });
    }
    
    const { data, error } = await client
      .from('posts')
      .insert([postData])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create post: ${error.message}`);
    }

    return data;
  }

  static async updatePost(id: string, postData: Partial<Omit<Post, 'id' | 'created_at' | 'updated_at'>>, accessToken?: string): Promise<Post> {
    // Use the user's access token to respect RLS policies
    let client = supabase;
    if (accessToken) {
      // Create a new client instance with the access token
      const { createClient } = await import('@supabase/supabase-js');
      client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      });
    }
    
    const { data, error } = await client
      .from('posts')
      .update(postData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update post: ${error.message}`);
    }

    return data;
  }

  static async deletePost(id: string, accessToken?: string): Promise<void> {
    // Use the user's access token to respect RLS policies
    let client = supabase;
    if (accessToken) {
      // Create a new client instance with the access token
      const { createClient } = await import('@supabase/supabase-js');
      client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        }
      });
    }
    
    const { error } = await client
      .from('posts')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Failed to delete post: ${error.message}`);
    }
  }

  // Get posts by specific user
  static async getPostsByUser(userId: string): Promise<Post[]> {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('author_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch user posts: ${error.message}`);
    }

    return data || [];
  }
}

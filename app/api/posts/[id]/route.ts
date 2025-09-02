import { NextRequest, NextResponse } from 'next/server';
import { BlogAPI } from '@/lib/api';
import { postSchema } from '@/lib/validations';
import { requireAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post = await BlogAPI.getPostById(params.id);
    
    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(post);
  } catch (error) {
    console.error(`GET /api/posts/${params.id} error:`, error);
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check if user is authenticated
    const user = await requireAuth(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Get the post to check ownership
    const post = await BlogAPI.getPostById(params.id);
    
    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }
    
    // Check if the authenticated user is the owner of the post
    if (post.author_id !== user.id) {
      return NextResponse.json(
        { error: 'You can only update your own posts' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Validate the request body (without author fields)
    const validatedData = postSchema.parse(body);
    
    // Check if user has a profile, create one if not
    let authorName = user.email || 'Unknown Author';
    
    // Try to get user's profile to get the username
    try {
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', user.id)
        .single();
      
      if (!profileError && profile) {
        authorName = profile.username || authorName;
      } else {
        // If no profile exists, try to create one
        const { error: createProfileError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            username: user.email?.split('@')[0] || 'user',
            email: user.email || ''
          });
        
        if (createProfileError) {
          console.warn('Failed to create profile:', createProfileError);
        }
      }
    } catch (profileError) {
      console.warn('Error checking user profile:', profileError);
    }
    
    // Update post with authenticated user's information
    const postData = {
      ...validatedData,
      author_id: user.id,
      author_name: authorName
    };
    
    // Get the authorization header to pass the access token
    const authHeader = request.headers.get('authorization');
    const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
    
    const updatedPost = await BlogAPI.updatePost(params.id, postData, accessToken);
    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error(`PUT /api/posts/${params.id} error:`, error);
    
    if (error instanceof Error && error.message === 'Authentication required') {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid request data', details: error },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to update post' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Check if user is authenticated
    const user = await requireAuth(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Get the post to check ownership
    const post = await BlogAPI.getPostById(params.id);
    
    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }
    
    // Check if the authenticated user is the owner of the post
    if (post.author_id !== user.id) {
      return NextResponse.json(
        { error: 'You can only delete your own posts' },
        { status: 403 }
      );
    }
    
    // Get the authorization header to pass the access token
    const authHeader = request.headers.get('authorization');
    const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
    
    await BlogAPI.deletePost(params.id, accessToken);
    return NextResponse.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error(`DELETE /api/posts/${params.id} error:`, error);
    
    if (error instanceof Error && error.message === 'Authentication required') {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    );
  }
}

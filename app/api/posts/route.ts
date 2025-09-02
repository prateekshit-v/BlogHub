import { NextRequest, NextResponse } from 'next/server';
import { BlogAPI } from '@/lib/api';
import { postSchema } from '@/lib/validations';
import { getSession } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const posts = await BlogAPI.getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('GET /api/posts error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const user = await getSession(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    // Validate the request body (without author fields)
    const validatedData = postSchema.parse(body);
    
    console.log('Creating post for user:', user.id, 'with data:', validatedData);
    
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
    
    // Create post with authenticated user's information
    const postData = {
      ...validatedData,
      author_id: user.id,
      author_name: authorName
    };
    
    // Get the authorization header to pass the access token
    const authHeader = request.headers.get('authorization');
    const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
    
    const newPost = await BlogAPI.createPost(postData, accessToken);
    console.log('Post created successfully:', newPost);
    
    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error('POST /api/posts error:', error);
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid request data', details: error },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create post', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

import { NextRequest } from 'next/server';
import { supabase } from './supabase';

export async function getSession(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.substring(7);
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return null;
    }
    
    return user;
  } catch (error) {
    return null;
  }
}

export function requireAuth(request: NextRequest) {
  const user = getSession(request);
  
  if (!user) {
    throw new Error('Authentication required');
  }
  
  return user;
}

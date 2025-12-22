import { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { findUserByEmail } from './db';

const secret = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || 'default-secret-change-this'
);

export interface JWTPayload {
  userId: string;
  email: string;
  name?: string | null;
  role: 'USER' | 'MANAGER' | 'ADMIN';
}

export async function verifyAuth(request: NextRequest): Promise<JWTPayload | null> {
  try {
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      return null;
    }

    const verified = await jwtVerify(token, secret);
    return verified.payload as unknown as JWTPayload;
  } catch (error) {
    console.error('Auth verification error:', error);
    return null;
  }
}

export async function requireAuth(request: NextRequest): Promise<JWTPayload> {
  const user = await verifyAuth(request);
  
  if (!user) {
    throw new Error('Unauthorized');
  }
  
  return user;
}

export async function requireRole(
  request: NextRequest, 
  allowedRoles: Array<'USER' | 'MANAGER' | 'ADMIN'>
): Promise<JWTPayload> {
  const user = await requireAuth(request);
  
  if (!allowedRoles.includes(user.role)) {
    throw new Error('Forbidden: Insufficient permissions');
  }
  
  return user;
}

export async function requireAdmin(request: NextRequest): Promise<JWTPayload> {
  return requireRole(request, ['ADMIN']);
}

export async function requireManager(request: NextRequest): Promise<JWTPayload> {
  return requireRole(request, ['MANAGER', 'ADMIN']);
}

export async function requireUser(request: NextRequest): Promise<JWTPayload> {
  return requireRole(request, ['USER', 'MANAGER', 'ADMIN']);
}

export function hasRole(user: JWTPayload, roles: Array<'USER' | 'MANAGER' | 'ADMIN'>): boolean {
  return roles.includes(user.role);
}

export function isAdmin(user: JWTPayload): boolean {
  return user.role === 'ADMIN';
}

export function isManager(user: JWTPayload): boolean {
  return user.role === 'MANAGER' || user.role === 'ADMIN';
}

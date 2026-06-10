import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { User } from '@/features/auth/types/auth.types';

interface MockUser extends User {
  password: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: '1',
    email: 'demo@kaifa.id',
    password: 'password123',
    name: 'Demo User',
    role: 'student',
  },
  {
    id: '2',
    email: 'teacher@kaifa.id',
    password: 'password123',
    name: 'Demo Teacher',
    role: 'teacher',
  },
];

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { email?: string; password?: string };
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ message: 'Email dan password wajib diisi' }, { status: 400 });
  }

  await new Promise((resolve) => setTimeout(resolve, 600));

  const found = MOCK_USERS.find((u) => u.email === email && u.password === password);

  if (!found) {
    return NextResponse.json({ message: 'Email atau password salah' }, { status: 401 });
  }

  const { password: _password, ...user } = found;

  const response = NextResponse.json({ user, message: 'Login berhasil' }, { status: 200 });

  response.cookies.set('auth-token', `mock-token-${user.id}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  response.cookies.delete('selected-grade');

  return response;
}

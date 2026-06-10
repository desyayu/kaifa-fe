import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { User } from '@/features/auth/types/auth.types';

const CLASS_USERS: Record<string, User> = {
  '9': {
    id: 'class-9',
    email: 'kelas9@kaifa.id',
    name: 'Siswa Kelas 9',
    role: 'student',
  },
  '12': {
    id: 'class-12',
    email: 'kelas12@kaifa.id',
    name: 'Siswa Kelas 12',
    role: 'student',
  },
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { grade?: string };
  const { grade } = body;
  const user = grade ? CLASS_USERS[grade] : undefined;

  if (!grade || !user) {
    return NextResponse.json({ message: 'Kelas tidak valid' }, { status: 400 });
  }

  const response = NextResponse.json({ user, message: 'Login berhasil' }, { status: 200 });

  response.cookies.set('auth-token', `mock-token-${user.id}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  response.cookies.set('selected-grade', grade, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  return response;
}

'use client';

import { useAuth } from '@/features/auth/hooks/use-auth';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-900">NuLingo</span>
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
              Demo
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              Halo, <span className="font-medium">{user?.name}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={logout}>
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
          <p className="mt-2 text-sm text-gray-500">
            Selamat datang, {user?.name}! Pilih silabus untuk memulai perjalanan belajar Anda.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {['English for Beginners', 'English for Business', 'English for Travel'].map(
              (title) => (
                <div
                  key={title}
                  className="rounded-xl border border-gray-200 bg-gray-50 p-5 transition-shadow hover:shadow-md"
                >
                  <h3 className="font-medium text-gray-900">{title}</h3>
                  <p className="mt-1 text-xs text-gray-500">Klik untuk melihat modul</p>
                </div>
              ),
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

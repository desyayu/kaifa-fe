'use client';

import { useAuth } from '@/features/auth/hooks/use-auth';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="bg-background min-h-screen">
      <header className="border-border bg-sidebar text-sidebar-foreground border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Kaifa</span>
            <span className="bg-accent text-accent-foreground rounded-full px-2 py-0.5 text-xs font-medium">
              Demo
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sidebar-foreground/75 text-sm">
              Halo, <span className="font-medium">{user?.name}</span>
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="text-sidebar-foreground hover:bg-sidebar-foreground/10 focus-visible:ring-accent"
              onClick={logout}
            >
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="bg-surface ring-border rounded-2xl p-8 shadow-sm ring-1">
          <h2 className="text-foreground text-lg font-semibold">Dashboard</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Selamat datang, {user?.name}! Pilih silabus untuk memulai perjalanan belajar Anda.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {['English for Beginners', 'English for Business', 'English for Travel'].map(
              (title) => (
                <div
                  key={title}
                  className="border-border bg-muted rounded-xl border p-5 transition-shadow hover:shadow-md"
                >
                  <h3 className="text-foreground font-medium">{title}</h3>
                  <p className="text-muted-foreground mt-1 text-xs">Klik untuk melihat modul</p>
                </div>
              ),
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

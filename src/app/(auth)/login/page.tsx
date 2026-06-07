import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = {
  title: 'Masuk - Kaifa',
  description: 'Masuk ke platform pembelajaran bahasa AI Kaifa',
};

export default function LoginPage() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-primary text-3xl font-bold">Kaifa</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Platform pembelajaran bahasa berbasis AI
          </p>
        </div>

        <div className="bg-surface ring-border rounded-2xl p-8 shadow-sm ring-1">
          <div className="mb-6">
            <h2 className="text-foreground text-xl font-semibold">Selamat Datang</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Masuk ke akun Anda untuk melanjutkan
            </p>
          </div>

          <LoginForm />
        </div>

        <div className="bg-accent/15 ring-accent/35 mt-4 rounded-xl px-4 py-3 ring-1">
          <p className="text-accent-foreground text-xs font-semibold">Kredensial Demo</p>
          <p className="text-accent-foreground/80 mt-1 text-xs">
            Email: <span className="font-mono">demo@kaifa.id</span>
          </p>
          <p className="text-accent-foreground/80 text-xs">
            Password: <span className="font-mono">password123</span>
          </p>
        </div>
      </div>
    </main>
  );
}

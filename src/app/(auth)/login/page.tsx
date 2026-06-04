import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = {
  title: 'Masuk — NuLingo',
  description: 'Masuk ke platform pembelajaran bahasa AI NuLingo',
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">NuLingo</h1>
          <p className="mt-1 text-sm text-gray-500">Platform pembelajaran bahasa berbasis AI</p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Selamat Datang</h2>
            <p className="mt-1 text-sm text-gray-500">Masuk ke akun Anda untuk melanjutkan</p>
          </div>

          <LoginForm />
        </div>

        <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3 ring-1 ring-blue-100">
          <p className="text-xs font-semibold text-blue-800">Kredensial Demo</p>
          <p className="mt-1 text-xs text-blue-700">
            Email: <span className="font-mono">demo@nulingo.id</span>
          </p>
          <p className="text-xs text-blue-700">
            Password: <span className="font-mono">password123</span>
          </p>
        </div>
      </div>
    </main>
  );
}

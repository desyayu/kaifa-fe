'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '../hooks/use-auth';
import { loginSchema, type LoginFormValues } from '../schemas/login.schema';

export function LoginForm() {
  const { login, isLoading, error } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form onSubmit={handleSubmit(login)} className="space-y-4" noValidate>
      {error && (
        <div
          className="bg-destructive/10 text-destructive rounded-lg px-4 py-3 text-sm"
          role="alert"
          aria-live="polite"
        >
          {error}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="email" required>
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="demo@kaifa.id"
          autoComplete="email"
          inputMode="email"
          className="min-h-12 text-base sm:text-sm"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password" required>
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Masukkan password"
          autoComplete="current-password"
          className="min-h-12 text-base sm:text-sm"
          error={errors.password?.message}
          {...register('password')}
        />
      </div>

      <Button type="submit" size="lg" className="min-h-12 w-full" isLoading={isLoading}>
        Masuk
      </Button>
    </form>
  );
}

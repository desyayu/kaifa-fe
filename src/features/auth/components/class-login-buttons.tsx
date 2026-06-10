'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { queueToastMessage } from '@/components/ui/toast-message';
import { useAuthStore } from '@/stores/auth.store';
import { classLoginService } from '../services/auth.service';

const classes = [
  {
    grade: '9',
    name: 'Kelas 9',
    description: 'Mulai belajar tingkat SMP',
    color: 'bg-[#f2b84b] hover:bg-[#e8aa38] focus-visible:ring-[#f2b84b]',
  },
  {
    grade: '12',
    name: 'Kelas 12',
    description: 'Mulai belajar tingkat SMA',
    color: 'bg-[#7b62bd] hover:bg-[#6d52af] focus-visible:ring-[#7b62bd]',
  },
];

export function ClassLoginButtons() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [loadingGrade, setLoadingGrade] = useState<string | null>(null);

  const loginWithClass = async (grade: string) => {
    setLoadingGrade(grade);

    try {
      const response = await classLoginService(grade);
      setUser(response.user);
      queueToastMessage(`Anda login dengan akun kelas ${grade}`);
      router.push(`/languages?grade=${grade}`);
    } catch (error) {
      queueToastMessage(error instanceof Error ? error.message : 'Login kelas gagal');
      setLoadingGrade(null);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {classes.map((classItem) => (
        <button
          key={classItem.name}
          type="button"
          onClick={() => loginWithClass(classItem.grade)}
          disabled={loadingGrade !== null}
          className={`${classItem.color} min-h-16 cursor-pointer rounded-2xl px-5 py-3.5 text-center text-white shadow-[0_6px_0_rgba(73,50,29,0.22)] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:opacity-70 sm:py-4`}
        >
          <span className="block text-lg font-black">
            {loadingGrade === classItem.grade ? 'Memproses...' : classItem.name}
          </span>
          <span className="mt-0.5 block text-xs font-medium text-white/80">
            {classItem.description}
          </span>
        </button>
      ))}
    </div>
  );
}

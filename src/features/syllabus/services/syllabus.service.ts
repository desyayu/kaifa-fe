import { grade9EnglishSyllabus } from '../data/syllabus.mock';
import type { GetSyllabusParams, SyllabusCatalog } from '../types/syllabus.types';

export async function getSyllabus({
  grade,
  subject,
}: GetSyllabusParams): Promise<SyllabusCatalog | null> {
  const apiUrl = process.env.SYLLABUS_API_URL;

  if (apiUrl) {
    const url = new URL('/syllabi', apiUrl);
    url.searchParams.set('grade', String(grade));
    url.searchParams.set('subject', subject);

    const response = await fetch(url, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('Gagal mengambil data silabus');
    }

    return response.json() as Promise<SyllabusCatalog>;
  }

  if (grade === grade9EnglishSyllabus.grade && subject === grade9EnglishSyllabus.subject) {
    return grade9EnglishSyllabus;
  }

  return null;
}

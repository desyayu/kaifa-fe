import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

function createApiUrl(endpoint: string, baseUrl: string) {
  return new URL(endpoint, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { user_text?: string } | null;
  const userText = body?.user_text?.trim();

  if (!userText) {
    return NextResponse.json({ success: false, message: 'Teks wajib diisi' }, { status: 400 });
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiBaseUrl) {
    return NextResponse.json(
      { success: false, message: 'Konfigurasi API assessment belum tersedia' },
      { status: 500 },
    );
  }

  const token = request.cookies.get('auth-token')?.value;
  const apiResponse = await fetch(createApiUrl('assessment/speech', apiBaseUrl), {
    method: 'POST',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ user_text: userText }),
  });

  if (!apiResponse.ok) {
    const error = (await apiResponse.json().catch(() => null)) as { message?: string } | null;

    return NextResponse.json(
      { success: false, message: error?.message ?? 'Gagal mengambil suara AI' },
      { status: apiResponse.status },
    );
  }

  return new Response(apiResponse.body, {
    status: 200,
    headers: {
      'Content-Type': apiResponse.headers.get('content-type') ?? 'audio/mpeg',
      'Cache-Control': 'no-store',
    },
  });
}

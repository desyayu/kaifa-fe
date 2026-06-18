import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { SendAssessmentChatResponse } from '@/features/assessment/types/assessment.types';

function createApiUrl(endpoint: string, baseUrl: string) {
  return new URL(endpoint, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    module_id?: string;
    user_text?: string;
  } | null;
  const moduleId = body?.module_id?.trim();
  const userText = body?.user_text?.trim();

  if (!moduleId || !userText) {
    return NextResponse.json(
      { success: false, message: 'Module dan teks jawaban wajib diisi' },
      { status: 400 },
    );
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiBaseUrl) {
    return NextResponse.json(
      {
        success: true,
        data: {
          reply: 'Thank you. Please continue with one more detail.',
        },
      },
      { status: 200 },
    );
  }

  const token = request.cookies.get('auth-token')?.value;
  const apiResponse = await fetch(createApiUrl('assessment/chat', apiBaseUrl), {
    method: 'POST',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ module_id: moduleId, user_text: userText }),
  });

  const payload = (await apiResponse.json().catch(() => null)) as SendAssessmentChatResponse | null;

  if (!apiResponse.ok || !payload?.success || !payload.data?.reply) {
    return NextResponse.json(
      {
        success: false,
        message: payload?.message ?? 'Gagal mengirim jawaban assessment',
      },
      { status: apiResponse.ok ? 500 : apiResponse.status },
    );
  }

  return NextResponse.json(payload, { status: 200 });
}

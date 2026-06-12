import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_ROUTES = ['/'];

function createLanguagesUrl(request: NextRequest, selectedGrade?: string) {
  const languagesUrl = new URL('/languages', request.url);

  if (selectedGrade === '9' || selectedGrade === '12') {
    languagesUrl.searchParams.set('grade', selectedGrade);
  }

  return languagesUrl;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = request.cookies.get('auth-token')?.value;
  const selectedGrade = request.cookies.get('selected-grade')?.value;
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    route === '/' ? pathname === route : pathname.startsWith(route),
  );

  if ((pathname === '/dashboard' || pathname.startsWith('/dashboard/')) && authToken) {
    return NextResponse.redirect(createLanguagesUrl(request, selectedGrade));
  }

  if (pathname === '/' && authToken) {
    return NextResponse.redirect(createLanguagesUrl(request, selectedGrade));
  }

  if (!isPublicRoute && !authToken) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|public).*)'],
};

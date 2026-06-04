import { proxy } from '../proxy';
import { NextResponse } from 'next/server';

jest.mock('next/server', () => ({
  NextResponse: {
    redirect: jest.fn((url: URL) => ({ type: 'redirect', url })),
    next: jest.fn(() => ({ type: 'next' })),
  },
}));

function makeRequest(pathname: string, authToken?: string) {
  return {
    nextUrl: { pathname },
    cookies: {
      get: (name: string) =>
        name === 'auth-token' && authToken ? { value: authToken } : undefined,
    },
    url: `http://localhost${pathname}`,
  } as never;
}

beforeEach(() => jest.clearAllMocks());

describe('proxy middleware', () => {
  it('redirects authenticated user from /login to /dashboard', () => {
    proxy(makeRequest('/login', 'token123'));

    expect(NextResponse.redirect).toHaveBeenCalled();
    const url = (NextResponse.redirect as jest.Mock).mock.calls[0][0] as URL;
    expect(url.pathname).toBe('/dashboard');
  });

  it('redirects unauthenticated user from protected route to /login with from param', () => {
    proxy(makeRequest('/dashboard'));

    expect(NextResponse.redirect).toHaveBeenCalled();
    const url = (NextResponse.redirect as jest.Mock).mock.calls[0][0] as URL;
    expect(url.pathname).toBe('/login');
    expect(url.searchParams.get('from')).toBe('/dashboard');
  });

  it('calls next() when authenticated user accesses protected route', () => {
    proxy(makeRequest('/dashboard', 'token123'));
    expect(NextResponse.next).toHaveBeenCalled();
  });

  it('calls next() when unauthenticated user accesses public route', () => {
    proxy(makeRequest('/login'));
    expect(NextResponse.next).toHaveBeenCalled();
  });
});

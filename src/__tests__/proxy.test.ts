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
  it('redirects unauthenticated user from protected route to home', () => {
    proxy(makeRequest('/admin'));

    expect(NextResponse.redirect).toHaveBeenCalled();
    const url = (NextResponse.redirect as jest.Mock).mock.calls[0][0] as URL;
    expect(url.pathname).toBe('/');
  });

  it('calls next() when authenticated user accesses protected route', () => {
    proxy(makeRequest('/admin', 'token123'));
    expect(NextResponse.next).toHaveBeenCalled();
  });

  it('calls next() when unauthenticated user accesses home', () => {
    proxy(makeRequest('/'));
    expect(NextResponse.next).toHaveBeenCalled();
  });

  it('calls next() when unauthenticated user accesses languages', () => {
    proxy(makeRequest('/languages'));
    expect(NextResponse.next).toHaveBeenCalled();
  });

  it('calls next() when unauthenticated user accesses dashboard language flow', () => {
    proxy(makeRequest('/dashboard'));
    expect(NextResponse.next).toHaveBeenCalled();
  });
});

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define protected routes
  const protectedRoutes = ['/courses', '/profile'];

  // Check if the current path is protected
  if (protectedRoutes.includes(pathname)) {
    // Check for access_token cookie
    const accessToken = request.cookies.get('access_token');

    if (!accessToken) {
      // Redirect to noaccess page
      return NextResponse.redirect(new URL('/noaccess', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/courses', '/profile'],
};

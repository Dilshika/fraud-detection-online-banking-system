// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
	const session = request.cookies.get('session-token'); // Check for auth cookie

	// If trying to access dashboard without a session, redirect to login
	if (request.nextUrl.pathname.startsWith('/dashboard') && !session) {
		return NextResponse.redirect(new URL('/login', request.url));
	}

	return NextResponse.next();
}

// Only run middleware on these paths
export const config = {
	matcher: ['/dashboard/:path*'],
};

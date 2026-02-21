import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { auth } from "./auth";

const intlMiddleware = createMiddleware(routing);

export default auth((req) => {
    const isApiAuthRoute = req.nextUrl.pathname.startsWith('/api/auth');
    const isPublicRoute = !req.nextUrl.pathname.startsWith('/admin') && !req.nextUrl.pathname.startsWith('/account');

    if (isApiAuthRoute) return;

    return intlMiddleware(req);
});

export const config = {
    // Match only internationalized pathnames
    matcher: ['/', '/(uz|ru|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};

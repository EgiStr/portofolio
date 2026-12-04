import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn:
        process.env.NODE_ENV === "production"
          ? "https://manager.eggisatria.my.id/login"
          : "/login",
    },
  },
);

export const config = {
  matcher: [
    // Protect all routes except:
    // - /api/auth (NextAuth routes)
    // - /api/drive (public API with API key auth)
    // - /api/revalidate (cross-app cache invalidation, uses REVALIDATE_SECRET)
    // - /api/v1 (external API, each route checks the x-api-key header with withApiKey)
    // - /_next (Next.js internals)
    // - /favicon.ico, /robots.txt, etc.
    "/((?!api/auth|api/drive|api/revalidate|api/v1|_next|favicon.ico|robots.txt).*)",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Practice middleware: adds a simple response header to matched pages.
export function middleware(_request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-practice-project", "frontend-assessment");
  return response;
}

export const config = {
  matcher: ["/", "/about/:path*"],
};

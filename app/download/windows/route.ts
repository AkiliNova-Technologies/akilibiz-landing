import { NextResponse, type NextRequest } from "next/server";

import { storeLinks } from "@/lib/store-links";

/**
 * Stable AkiliBiz link for Windows users: sends them to the official Microsoft Store
 * listing. Share this link instead of the store URL so the listing can change
 * without breaking links. Until the listing is set, it opens the Download page.
 */
export function GET(request: NextRequest) {
  const target = storeLinks().windows ?? new URL("/download", request.url).toString();
  return NextResponse.redirect(target, 307);
}

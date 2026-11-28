import { NextResponse } from "next/server";
import { googleFormUrl } from "@/lib/google-form";

export const dynamic = "force-dynamic";

export function GET() {
  const destination = googleFormUrl();
  if (!destination) {
    return new NextResponse("Registration is temporarily unavailable. Please contact the event team.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  const response = NextResponse.redirect(destination, 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

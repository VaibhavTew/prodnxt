import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json({
    ok: false,
    error: "Individual checkout has closed. Contact ProdNxt Academy about a learning partnership.",
  }, { status: 410 });
}

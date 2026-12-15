import { NextResponse } from "next/server";
import { getStudioData } from "@/lib/studioDb";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getStudioData();
  return NextResponse.json(
    {
      ...result.data,
      storageMode: result.storageMode,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

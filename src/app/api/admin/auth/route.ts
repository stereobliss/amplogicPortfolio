import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getExpectedAdminPassword,
  isAdminAuthenticated,
  verifyPasswordMatch,
} from "@/lib/adminAuth";
import { isMongoConfigured } from "@/lib/mongodb";
import { getStudioData } from "@/lib/studioDb";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  const { password, isDevFallback } = getExpectedAdminPassword();
  const studioStatus = await getStudioData();

  return NextResponse.json({
    authenticated,
    adminConfigured: Boolean(password),
    isDevFallbackPassword: isDevFallback,
    mongoConfigured: isMongoConfigured(),
    storageMode: studioStatus.storageMode,
    mongoError: studioStatus.mongoError,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const input = body.password ?? "";
    const { password } = getExpectedAdminPassword();

    if (!password) {
      return NextResponse.json(
        {
          error:
            "ADMIN_PASSWORD is not configured in environment variables.",
        },
        { status: 500 }
      );
    }

    if (!verifyPasswordMatch(input, password)) {
      return NextResponse.json(
        { error: "Invalid studio admin password." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}

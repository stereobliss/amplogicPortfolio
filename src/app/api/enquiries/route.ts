import { NextResponse } from "next/server";
import type { EnquiryRecord } from "@/data/portfolio";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  createEnquiryInDb,
  deleteEnquiryInDb,
  listEnquiriesFromDb,
  updateEnquiryStatusInDb,
} from "@/lib/studioDb";

export const dynamic = "force-dynamic";

export async function GET() {
  // Only expose full inbox to authenticated studio admins
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ enquiries: [] });
  }

  const result = await listEnquiriesFromDb();
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryRecord>;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "Mixing & Mastering";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and project brief are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const record: EnquiryRecord = {
      id: `enq_${Date.now().toString(36)}`,
      name,
      email,
      company: body.company?.trim() || undefined,
      service,
      budget: body.budget?.trim() || undefined,
      message,
      createdAt: new Date().toISOString(),
      status: "new",
    };

    const saved = await createEnquiryInDb(record);
    return NextResponse.json(
      { enquiry: saved.enquiry, storageMode: saved.storageMode },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: "new" | "reviewed";
    };
    if (!body.id || (body.status !== "new" && body.status !== "reviewed")) {
      return NextResponse.json(
        { error: "Valid enquiry id and status are required." },
        { status: 400 }
      );
    }
    const ok = await updateEnquiryStatusInDb(body.id, body.status);
    if (!ok) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json({ error: "Enquiry id required." }, { status: 400 });
    }
    const ok = await deleteEnquiryInDb(id);
    if (!ok) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete enquiry." }, { status: 500 });
  }
}

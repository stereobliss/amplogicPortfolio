import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { EnquiryRecord } from "@/data/portfolio";

function getEnquiriesFilePath(): string {
  // Vercel serverless filesystem is read-only outside os.tmpdir()
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "amplogic-enquiries.json");
  }
  return path.join(process.cwd(), "data", "enquiries.json");
}

async function readEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(getEnquiriesFilePath(), "utf-8");
    return JSON.parse(raw) as EnquiryRecord[];
  } catch {
    return [];
  }
}

async function writeEnquiries(records: EnquiryRecord[]): Promise<void> {
  const filePath = getEnquiriesFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(records, null, 2), "utf-8");
}

export async function GET() {
  const enquiries = await readEnquiries();
  return NextResponse.json({ enquiries });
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

    let total = 1;
    try {
      const existing = await readEnquiries();
      const next = [record, ...existing].slice(0, 100);
      await writeEnquiries(next);
      total = next.length;
    } catch {
      // Never fail the request if ephemeral storage cannot write; client also persists locally
    }

    return NextResponse.json({ enquiry: record, total }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

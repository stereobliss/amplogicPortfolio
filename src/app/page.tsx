import React from "react";
import { LinktreePageClient } from "@/components/LinktreePageClient";
import { getStudioData } from "@/lib/studioDb";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data } = await getStudioData();
  return <LinktreePageClient initialData={data} />;
}

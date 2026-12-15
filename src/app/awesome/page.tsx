import React from "react";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Studio Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AwesomeAdminPage() {
  return <AdminDashboardClient />;
}

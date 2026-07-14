import { NextResponse } from "next/server";
import { getReportStorage } from "@/lib/storage";

export async function GET() {
  const storage = getReportStorage();
  const reports = await storage.list();
  return NextResponse.json(reports);
}

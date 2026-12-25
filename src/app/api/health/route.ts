import { NextResponse } from "next/server";
import { getServiceHealth } from "@/lib/health";

export async function GET() {
  const services = getServiceHealth();
  const configuredCount = Object.values(services).filter(Boolean).length;
  const totalCount = Object.keys(services).length;

  return NextResponse.json({
    ok: true,
    timestamp: new Date().toISOString(),
    configuredCount,
    totalCount,
    services,
  });
}

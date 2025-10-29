import { NextResponse } from "next/server";

export async function middleware(request: Request) {
  console.log(`[${new Date().toISOString()}] ${request.method} ${request.url}`);
  return NextResponse.next();
}

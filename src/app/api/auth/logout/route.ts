import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const appUrl = "http://localhost:3000"; // test
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  // return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}`)
  return NextResponse.redirect(appUrl);
}

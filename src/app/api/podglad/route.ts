import { NextResponse, type NextRequest } from "next/server";

import { createToken, isPasswordCorrect, PREVIEW_COOKIE, PREVIEW_DAYS } from "@/lib/preview";

const WRONG_PASSWORD_DELAY_MS = 1_000;

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const redirectTo = (path: string) => new NextResponse(null, { status: 303, headers: { Location: path } });

  if (form.has("wyjdz")) {
    const res = redirectTo("/");
    res.cookies.delete(PREVIEW_COOKIE);
    return res;
  }

  if (!isPasswordCorrect(form.get("haslo"))) {
    await new Promise((resolve) => setTimeout(resolve, WRONG_PASSWORD_DELAY_MS));
    return redirectTo("/podglad?blad=1");
  }

  const res = redirectTo("/");
  res.cookies.set(PREVIEW_COOKIE, createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: PREVIEW_DAYS * 86_400,
  });
  return res;
}

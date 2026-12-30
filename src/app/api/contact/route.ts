import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

type ContactBody = {
  name?: string;
  email?: string;
  mobile?: string;
  message?: string;
  locale?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const mobile = body.mobile?.trim() || null;
  const message = body.message?.trim() ?? "";
  const locale = body.locale === "en" ? "en" : "ar";

  if (name.length < 2 || message.length < 5 || !isEmail(email)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  await sql(
    `insert into contact_messages (name, email, mobile, message, locale)
     values ($1, $2, $3, $4, $5)`,
    [name, email, mobile, message, locale],
  );

  return NextResponse.json({ ok: true });
}

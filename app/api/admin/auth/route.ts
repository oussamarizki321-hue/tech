import { NextRequest, NextResponse } from "next/server";
import { checkLoginRateLimit, clearAdminCookie, createSession, hashPassword, setAdminCookie, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  if (!(await checkLoginRateLimit())) {
    return NextResponse.json({ error: "Too many login attempts. Try again in 15 minutes." }, { status: 429 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || !("password" in body) || typeof body.password !== "string" || !body.password.length) {
    return NextResponse.json({ error: "Enter a valid password." }, { status: 400 });
  }

  let admin;
  try {
    admin = await prisma.admin.findUnique({ where: { username: "admin" } });
    if (!admin) {
      const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;
      if (!initialPassword || initialPassword.length < 4) {
        return NextResponse.json({ error: "Server configuration error." }, { status: 500 });
      }
      admin = await prisma.admin.create({
        data: { username: "admin", passwordHash: await hashPassword(initialPassword) },
      });
    }
  } catch (error) {
    console.error("Admin authentication database error.", error);
    return NextResponse.json({ error: "Database unavailable. Please try again later." }, { status: 503 });
  }

  if (!(await verifyPassword(body.password, admin.passwordHash))) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  try {
    const response = NextResponse.json({ ok: true });
    await setAdminCookie(response, await createSession());
    return response;
  } catch (error) {
    console.error("Admin session creation error.", error);
    return NextResponse.json({ error: "Server configuration error." }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  await clearAdminCookie(response);
  return response;
}

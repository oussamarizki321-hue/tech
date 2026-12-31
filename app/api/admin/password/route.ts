import { NextRequest, NextResponse } from "next/server";
import { hashPassword, requireAdmin, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: NextRequest) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || !("currentPassword" in body) || !("newPassword" in body) ||
    typeof body.currentPassword !== "string" || typeof body.newPassword !== "string" ||
    body.newPassword.length < 4 || body.newPassword.length > 128) {
    return NextResponse.json({ error: "Use a new password between 4 and 128 characters." }, { status: 400 });
  }
  if (body.newPassword.length < 8 && body.newPassword !== process.env.ADMIN_INITIAL_PASSWORD) {
    return NextResponse.json({ error: "Use at least 8 characters, or the configured initial password." }, { status: 400 });
  }
  const admin = await prisma.admin.findUnique({ where: { username: "admin" } });
  if (!admin || !(await verifyPassword(body.currentPassword, admin.passwordHash))) {
    return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
  }
  await prisma.admin.update({ where: { id: admin.id }, data: { passwordHash: await hashPassword(body.newPassword) } });
  return NextResponse.json({ ok: true });
}

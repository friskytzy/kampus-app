"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type LoginState = {
  error?: string;
} | undefined;

export async function login(
  _prev: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "Email atau password salah." };
  }

  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) {
    return { error: "Email atau password salah." };
  }

  await createSession(
    user.id,
    user.role as "MAHASISWA" | "DOSEN" | "ADMIN",
    user.name
  );
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}

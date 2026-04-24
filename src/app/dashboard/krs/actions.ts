"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function enrollCourse(formData: FormData) {
  const session = await requireRole(["MAHASISWA"]);
  const courseId = String(formData.get("courseId") ?? "");
  if (!courseId) return;

  const existing = await prisma.enrollment.findUnique({
    where: {
      studentId_courseId: { studentId: session.userId, courseId },
    },
  });
  if (existing) return;

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { _count: { select: { enrollments: true } } },
  });
  if (!course) return;
  if (course._count.enrollments >= course.kapasitas) return;

  await prisma.enrollment.create({
    data: { studentId: session.userId, courseId },
  });
  revalidatePath("/dashboard/krs");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/jadwal");
  revalidatePath("/dashboard/khs");
}

export async function dropCourse(formData: FormData) {
  const session = await requireRole(["MAHASISWA"]);
  const courseId = String(formData.get("courseId") ?? "");
  if (!courseId) return;

  await prisma.enrollment.deleteMany({
    where: { studentId: session.userId, courseId },
  });
  revalidatePath("/dashboard/krs");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/jadwal");
  revalidatePath("/dashboard/khs");
}

"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { angkaToHuruf } from "@/lib/grading";

export async function updateGrade(formData: FormData) {
  const session = await requireRole(["DOSEN"]);
  const enrollmentId = String(formData.get("enrollmentId") ?? "");
  const nilaiStr = String(formData.get("nilai") ?? "").trim();

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: { course: true },
  });
  if (!enrollment) return;
  if (enrollment.course.dosenId !== session.userId) return;

  if (nilaiStr === "") {
    await prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { nilaiAngka: null, nilaiHuruf: null },
    });
  } else {
    const n = Number(nilaiStr);
    if (Number.isNaN(n) || n < 0 || n > 100) return;
    await prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { nilaiAngka: n, nilaiHuruf: angkaToHuruf(n) },
    });
  }

  revalidatePath(`/dashboard/kelas/${enrollment.courseId}`);
}

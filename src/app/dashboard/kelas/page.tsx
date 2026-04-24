import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function KelasDosenPage() {
  const session = await requireRole(["DOSEN"]);
  const courses = await prisma.course.findMany({
    where: { dosenId: session.userId },
    include: { _count: { select: { enrollments: true } } },
    orderBy: { code: "asc" },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Kelas yang Diampu</h1>
      <p className="text-slate-600 mb-8">
        Kelola daftar peserta dan input nilai tiap kelas.
      </p>

      <div className="grid gap-4">
        {courses.map((c) => (
          <Link
            key={c.id}
            href={`/dashboard/kelas/${c.id}`}
            className="bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-between hover:border-blue-400 hover:shadow-sm transition"
          >
            <div>
              <div className="text-xs font-mono text-slate-500">{c.code}</div>
              <div className="font-semibold text-slate-900 text-lg">{c.name}</div>
              <div className="text-sm text-slate-600 mt-1">
                {c.sks} SKS · {c.hari} {c.jamMulai}-{c.jamSelesai} · {c.ruang}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-700">
                {c._count.enrollments}
              </div>
              <div className="text-xs text-slate-500">mahasiswa</div>
            </div>
          </Link>
        ))}
        {courses.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
            Anda belum memiliki kelas yang diampu.
          </div>
        )}
      </div>
    </div>
  );
}

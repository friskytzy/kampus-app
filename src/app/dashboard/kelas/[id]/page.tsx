import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { updateGrade } from "./actions";

export default async function DetailKelasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireRole(["DOSEN"]);

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      enrollments: {
        include: { student: true },
        orderBy: { student: { nim: "asc" } },
      },
    },
  });
  if (!course || course.dosenId !== session.userId) notFound();

  return (
    <div>
      <Link
        href="/dashboard/kelas"
        className="text-sm text-slate-500 hover:text-slate-700 mb-4 inline-block"
      >
        ← Kembali ke daftar kelas
      </Link>
      <h1 className="text-3xl font-bold text-slate-900 mb-1">{course.name}</h1>
      <p className="text-slate-600 mb-8">
        {course.code} · {course.sks} SKS · {course.hari} {course.jamMulai}-
        {course.jamSelesai} · {course.ruang}
      </p>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">
            Daftar Peserta ({course.enrollments.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">NIM</th>
                <th className="px-4 py-3 text-left">Nama</th>
                <th className="px-4 py-3 text-left">Prodi</th>
                <th className="px-4 py-3 text-center">Nilai Angka</th>
                <th className="px-4 py-3 text-center">Huruf</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {course.enrollments.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">
                    {e.student.nim ?? "-"}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {e.student.name}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {e.student.prodi ?? "-"}
                  </td>
                  <td className="px-4 py-3">
                    <form
                      action={updateGrade}
                      className="flex items-center justify-center gap-2"
                    >
                      <input
                        type="hidden"
                        name="enrollmentId"
                        value={e.id}
                      />
                      <input
                        type="number"
                        name="nilai"
                        min={0}
                        max={100}
                        step={0.1}
                        defaultValue={e.nilaiAngka ?? ""}
                        className="w-20 px-2 py-1 rounded-md border border-slate-300 text-center"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1 rounded-md text-xs font-medium bg-blue-700 text-white hover:bg-blue-800"
                      >
                        Simpan
                      </button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {e.nilaiHuruf ?? (
                      <span className="text-slate-400 text-xs">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {e.nilaiAngka != null ? (
                      <span className="text-xs text-green-700 font-medium">
                        ✓ Dinilai
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Belum</span>
                    )}
                  </td>
                </tr>
              ))}
              {course.enrollments.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-slate-500 text-sm"
                  >
                    Belum ada mahasiswa yang mendaftar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

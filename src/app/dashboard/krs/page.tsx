import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { enrollCourse, dropCourse } from "./actions";

export default async function KrsPage() {
  const session = await requireRole(["MAHASISWA"]);

  const [allCourses, myEnrollments] = await Promise.all([
    prisma.course.findMany({
      orderBy: [{ semester: "asc" }, { code: "asc" }],
      include: {
        dosen: true,
        _count: { select: { enrollments: true } },
      },
    }),
    prisma.enrollment.findMany({
      where: { studentId: session.userId },
      include: { course: { include: { dosen: true } } },
    }),
  ]);

  const enrolledIds = new Set(myEnrollments.map((e) => e.courseId));
  const totalSks = myEnrollments.reduce((s, e) => s + e.course.sks, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Kartu Rencana Studi</h1>
      <p className="text-slate-600 mb-6">
        Pilih mata kuliah yang ingin Anda ambil pada semester ini. Maksimal 24
        SKS.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="text-sm text-blue-900">
          <b>Total SKS diambil:</b> {totalSks} SKS &middot;{" "}
          <b>Mata kuliah:</b> {myEnrollments.length}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 mb-8 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-semibold text-slate-900">Mata Kuliah yang Diambil</h2>
        </div>
        {myEnrollments.length === 0 ? (
          <div className="p-6 text-sm text-slate-500">
            Belum ada mata kuliah yang diambil.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {myEnrollments.map((e) => (
              <li
                key={e.id}
                className="px-6 py-4 flex items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{e.course.name}</div>
                  <div className="text-xs text-slate-500">
                    {e.course.code} · {e.course.sks} SKS · {e.course.dosen.name} ·{" "}
                    {e.course.hari} {e.course.jamMulai}
                  </div>
                </div>
                <form action={dropCourse}>
                  <input type="hidden" name="courseId" value={e.courseId} />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-md text-xs font-medium text-red-700 border border-red-200 hover:bg-red-50"
                  >
                    Batalkan
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-semibold text-slate-900">Mata Kuliah Tersedia</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">Kode</th>
                <th className="px-4 py-3 text-left">Mata Kuliah</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3 text-left">Jadwal</th>
                <th className="px-4 py-3 text-center">Peminat</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allCourses.map((c) => {
                const taken = enrolledIds.has(c.id);
                const full = c._count.enrollments >= c.kapasitas;
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {c.code}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{c.name}</div>
                      <div className="text-xs text-slate-500">
                        {c.dosen.name}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">{c.sks}</td>
                    <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                      {c.hari}, {c.jamMulai}-{c.jamSelesai}
                    </td>
                    <td className="px-4 py-3 text-center text-slate-600">
                      {c._count.enrollments}/{c.kapasitas}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {taken ? (
                        <span className="text-xs font-medium text-green-700">
                          ✓ Diambil
                        </span>
                      ) : full ? (
                        <span className="text-xs font-medium text-slate-400">
                          Penuh
                        </span>
                      ) : (
                        <form action={enrollCourse}>
                          <input type="hidden" name="courseId" value={c.id} />
                          <button
                            type="submit"
                            className="px-3 py-1.5 rounded-md text-xs font-medium bg-blue-700 text-white hover:bg-blue-800"
                          >
                            + Ambil
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function AdminCoursesPage() {
  await requireRole(["ADMIN"]);
  const courses = await prisma.course.findMany({
    orderBy: [{ semester: "asc" }, { code: "asc" }],
    include: {
      dosen: true,
      _count: { select: { enrollments: true } },
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Kelola Mata Kuliah</h1>
      <p className="text-slate-600 mb-8">
        Daftar seluruh mata kuliah dan statistik peminat.
      </p>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">Kode</th>
                <th className="px-4 py-3 text-left">Mata Kuliah</th>
                <th className="px-4 py-3 text-left">Dosen</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3 text-center">Sem</th>
                <th className="px-4 py-3 text-left">Jadwal</th>
                <th className="px-4 py-3 text-center">Kapasitas</th>
                <th className="px-4 py-3 text-center">Peminat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{c.code}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {c.name}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{c.dosen.name}</td>
                  <td className="px-4 py-3 text-center">{c.sks}</td>
                  <td className="px-4 py-3 text-center">{c.semester}</td>
                  <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                    {c.hari}, {c.jamMulai}-{c.jamSelesai}
                  </td>
                  <td className="px-4 py-3 text-center">{c.kapasitas}</td>
                  <td className="px-4 py-3 text-center font-semibold text-blue-700">
                    {c._count.enrollments}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

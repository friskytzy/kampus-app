import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { angkaToBobot } from "@/lib/grading";

export default async function KhsPage() {
  const session = await requireRole(["MAHASISWA"]);
  const enrollments = await prisma.enrollment.findMany({
    where: { studentId: session.userId },
    include: { course: { include: { dosen: true } } },
    orderBy: { course: { code: "asc" } },
  });

  const graded = enrollments.filter((e) => e.nilaiAngka != null);
  const totalSks = enrollments.reduce((s, e) => s + e.course.sks, 0);
  const totalBobotSks = graded.reduce(
    (s, e) => s + angkaToBobot(e.nilaiAngka!) * e.course.sks,
    0
  );
  const totalSksGraded = graded.reduce((s, e) => s + e.course.sks, 0);
  const ipk = totalSksGraded > 0 ? totalBobotSks / totalSksGraded : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Kartu Hasil Studi
      </h1>
      <p className="text-slate-600 mb-6">
        Rekap nilai dari mata kuliah yang telah Anda ambil.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <InfoCard label="Total SKS" value={String(totalSks)} />
        <InfoCard
          label="SKS Sudah Dinilai"
          value={`${totalSksGraded} / ${totalSks}`}
        />
        <InfoCard label="IPK" value={ipk.toFixed(2)} highlight />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">Kode</th>
                <th className="px-4 py-3 text-left">Mata Kuliah</th>
                <th className="px-4 py-3 text-left">Dosen</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3 text-center">Angka</th>
                <th className="px-4 py-3 text-center">Huruf</th>
                <th className="px-4 py-3 text-center">Bobot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enrollments.map((e) => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{e.course.code}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {e.course.name}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{e.course.dosen.name}</td>
                  <td className="px-4 py-3 text-center">{e.course.sks}</td>
                  <td className="px-4 py-3 text-center">
                    {e.nilaiAngka != null ? e.nilaiAngka : "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {e.nilaiHuruf ? (
                      <span className={gradePill(e.nilaiHuruf)}>
                        {e.nilaiHuruf}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-xs">Belum</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center text-slate-700">
                    {e.nilaiAngka != null
                      ? angkaToBobot(e.nilaiAngka).toFixed(1)
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {enrollments.length === 0 && (
            <div className="p-6 text-center text-slate-500 text-sm">
              Belum ada nilai. Ambil mata kuliah terlebih dahulu di halaman KRS.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function gradePill(g: string) {
  const base =
    "inline-flex items-center justify-center min-w-[2.5rem] px-2 py-0.5 rounded-md text-xs font-bold";
  if (g.startsWith("A")) return `${base} bg-green-100 text-green-800`;
  if (g.startsWith("B")) return `${base} bg-blue-100 text-blue-800`;
  if (g.startsWith("C")) return `${base} bg-yellow-100 text-yellow-800`;
  if (g === "D") return `${base} bg-orange-100 text-orange-800`;
  return `${base} bg-red-100 text-red-800`;
}

function InfoCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        highlight
          ? "bg-blue-700 border-blue-700 text-white"
          : "bg-white border-slate-200"
      }`}
    >
      <div
        className={`text-xs uppercase tracking-wide ${
          highlight ? "text-blue-100" : "text-slate-500"
        }`}
      >
        {label}
      </div>
      <div className="text-3xl font-bold mt-1">{value}</div>
    </div>
  );
}

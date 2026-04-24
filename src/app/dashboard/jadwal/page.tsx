import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

const HARI_URUT = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

type JadwalItem = {
  hari: string;
  jamMulai: string;
  jamSelesai: string;
  ruang: string;
  name: string;
  code: string;
  extra: string;
};

export default async function JadwalPage() {
  const session = await requireRole(["MAHASISWA", "DOSEN"]);

  let items: JadwalItem[] = [];
  let title = "Jadwal Kuliah";
  let subtitle = "";

  if (session.role === "MAHASISWA") {
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: session.userId },
      include: { course: { include: { dosen: true } } },
    });
    items = enrollments.map((e) => ({
      hari: e.course.hari,
      jamMulai: e.course.jamMulai,
      jamSelesai: e.course.jamSelesai,
      ruang: e.course.ruang,
      name: e.course.name,
      code: e.course.code,
      extra: `Dosen: ${e.course.dosen.name}`,
    }));
    subtitle = "Jadwal mata kuliah yang Anda ambil pada KRS.";
  } else {
    const courses = await prisma.course.findMany({
      where: { dosenId: session.userId },
    });
    items = courses.map((c) => ({
      hari: c.hari,
      jamMulai: c.jamMulai,
      jamSelesai: c.jamSelesai,
      ruang: c.ruang,
      name: c.name,
      code: c.code,
      extra: `${c.sks} SKS`,
    }));
    title = "Jadwal Mengajar";
    subtitle = "Jadwal kelas yang Anda ampu.";
  }

  const byHari = HARI_URUT.map((hari) => ({
    hari,
    items: items
      .filter((i) => i.hari === hari)
      .sort((a, b) => a.jamMulai.localeCompare(b.jamMulai)),
  }));

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
      <p className="text-slate-600 mb-8">{subtitle}</p>

      {items.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
          Belum ada jadwal.
        </div>
      ) : (
        <div className="grid gap-4">
          {byHari
            .filter((d) => d.items.length > 0)
            .map((d) => (
              <div
                key={d.hari}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <div className="px-6 py-3 bg-blue-50 border-b border-blue-100 font-semibold text-blue-900">
                  {d.hari}
                </div>
                <ul className="divide-y divide-slate-100">
                  {d.items.map((i, idx) => (
                    <li
                      key={idx}
                      className="px-6 py-4 flex items-start gap-4 hover:bg-slate-50"
                    >
                      <div className="w-28 shrink-0 text-sm font-mono text-slate-700">
                        {i.jamMulai}
                        <br />
                        <span className="text-xs text-slate-400">
                          - {i.jamSelesai}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{i.name}</div>
                        <div className="text-xs text-slate-500">
                          {i.code} · {i.extra}
                        </div>
                      </div>
                      <div className="text-sm text-slate-600 whitespace-nowrap">
                        🏛️ {i.ruang}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

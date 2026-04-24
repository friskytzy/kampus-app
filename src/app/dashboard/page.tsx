import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await requireSession();

  if (session.role === "MAHASISWA") return <MahasiswaHome userId={session.userId} name={session.name} />;
  if (session.role === "DOSEN") return <DosenHome userId={session.userId} name={session.name} />;
  return <AdminHome name={session.name} />;
}

async function MahasiswaHome({ userId, name }: { userId: string; name: string }) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const enrollments = await prisma.enrollment.findMany({
    where: { studentId: userId },
    include: { course: { include: { dosen: true } } },
  });
  const totalSks = enrollments.reduce((s, e) => s + e.course.sks, 0);
  const graded = enrollments.filter((e) => e.nilaiAngka != null);
  const ipk =
    graded.length > 0
      ? graded.reduce((s, e) => s + angkaToBobot(e.nilaiAngka!) * e.course.sks, 0) /
        graded.reduce((s, e) => s + e.course.sks, 0)
      : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Halo, {name.split(" ")[0]} 👋
      </h1>
      <p className="text-slate-600 mb-8">
        Selamat datang di portal mahasiswa. Berikut ringkasan akademik Anda.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="NIM" value={user?.nim ?? "-"} icon="🆔" />
        <StatCard label="Total SKS Aktif" value={String(totalSks)} icon="📚" />
        <StatCard label="IPK Sementara" value={ipk.toFixed(2)} icon="📊" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900">Mata Kuliah Semester Ini</h2>
          <Link href="/dashboard/krs" className="text-sm text-blue-700 hover:underline">
            Kelola KRS →
          </Link>
        </div>
        {enrollments.length === 0 ? (
          <p className="text-sm text-slate-500">
            Belum ada mata kuliah. Silakan ambil KRS.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {enrollments.map((e) => (
              <li key={e.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900">
                    {e.course.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {e.course.code} · {e.course.sks} SKS · {e.course.dosen.name}
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  {e.course.hari}, {e.course.jamMulai}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

async function DosenHome({ userId, name }: { userId: string; name: string }) {
  const courses = await prisma.course.findMany({
    where: { dosenId: userId },
    include: { enrollments: true },
  });
  const totalMhs = courses.reduce((s, c) => s + c.enrollments.length, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Selamat Datang, {name}
      </h1>
      <p className="text-slate-600 mb-8">Ringkasan perkuliahan Anda.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Kelas Diampu" value={String(courses.length)} icon="🧑‍🏫" />
        <StatCard label="Total Mahasiswa" value={String(totalMhs)} icon="👥" />
        <StatCard
          label="Total SKS"
          value={String(courses.reduce((s, c) => s + c.sks, 0))}
          icon="📚"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-900">Kelas yang Diampu</h2>
          <Link href="/dashboard/kelas" className="text-sm text-blue-700 hover:underline">
            Lihat semua →
          </Link>
        </div>
        {courses.length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada kelas.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {courses.slice(0, 5).map((c) => (
              <li key={c.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-medium text-slate-900">{c.name}</div>
                  <div className="text-xs text-slate-500">
                    {c.code} · {c.hari}, {c.jamMulai}-{c.jamSelesai} · {c.ruang}
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  {c.enrollments.length} mhs
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

async function AdminHome({ name }: { name: string }) {
  const [userCount, mhsCount, dosenCount, courseCount, enrollCount] =
    await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: "MAHASISWA" } }),
      prisma.user.count({ where: { role: "DOSEN" } }),
      prisma.course.count(),
      prisma.enrollment.count(),
    ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Halo, {name}
      </h1>
      <p className="text-slate-600 mb-8">Panel admin sistem akademik.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total User" value={String(userCount)} icon="👥" />
        <StatCard label="Mahasiswa" value={String(mhsCount)} icon="👨‍🎓" />
        <StatCard label="Dosen" value={String(dosenCount)} icon="👨‍🏫" />
        <StatCard label="Mata Kuliah" value={String(courseCount)} icon="📚" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="font-semibold text-slate-900 mb-2">Statistik</h2>
        <p className="text-sm text-slate-600">
          Total pendaftaran (enrollment) aktif: <b>{enrollCount}</b>
        </p>
        <div className="mt-4 flex gap-3">
          <Link
            href="/dashboard/admin/users"
            className="px-4 py-2 rounded-md bg-blue-700 text-white text-sm font-medium hover:bg-blue-800"
          >
            Kelola User
          </Link>
          <Link
            href="/dashboard/admin/mata-kuliah"
            className="px-4 py-2 rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-100"
          >
            Kelola Mata Kuliah
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center gap-3">
        <div className="text-3xl">{icon}</div>
        <div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">
            {label}
          </div>
          <div className="text-2xl font-bold text-slate-900">{value}</div>
        </div>
      </div>
    </div>
  );
}

function angkaToBobot(n: number): number {
  if (n >= 85) return 4.0;
  if (n >= 75) return 3.5;
  if (n >= 70) return 3.0;
  if (n >= 65) return 2.5;
  if (n >= 60) return 2.0;
  if (n >= 50) return 1.0;
  return 0;
}

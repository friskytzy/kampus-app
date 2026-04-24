import Link from "next/link";
import { getSession } from "@/lib/session";

export default async function Home() {
  const session = await getSession();

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-[color:var(--primary)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
              🎓
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">SIAK Kampus</h1>
              <p className="text-xs opacity-90 leading-tight">
                Sistem Informasi Akademik
              </p>
            </div>
          </div>
          <nav className="flex gap-4 items-center text-sm">
            {session ? (
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-md bg-white text-[color:var(--primary)] font-medium hover:bg-slate-100"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 rounded-md bg-white text-[color:var(--primary)] font-medium hover:bg-slate-100"
              >
                Masuk
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white">
          <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Portal Akademik Modern untuk Kampus Digital
              </h2>
              <p className="text-lg text-blue-100 mb-8">
                Kelola KRS, lihat jadwal kuliah, pantau nilai, dan semua
                kebutuhan akademik dalam satu platform terintegrasi.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="px-6 py-3 rounded-md bg-white text-blue-900 font-semibold hover:bg-blue-50"
                >
                  Masuk ke Portal
                </Link>
                <a
                  href="#fitur"
                  className="px-6 py-3 rounded-md border border-white/40 hover:bg-white/10"
                >
                  Pelajari Fitur
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <div className="text-sm text-blue-100 mb-2">Akun Demo</div>
                <ul className="space-y-2 text-sm font-mono">
                  <li>👨‍🎓 arjen@student.kampus.ac.id / mhs123</li>
                  <li>👨‍🏫 budi.santoso@kampus.ac.id / dosen123</li>
                  <li>👤 admin@kampus.ac.id / admin123</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="fitur" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-3xl font-bold text-center mb-12 text-slate-900">
              Fitur Unggulan
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "📝",
                  title: "KRS Online",
                  desc: "Ambil mata kuliah dengan mudah, cek kapasitas & jadwal secara real-time.",
                },
                {
                  icon: "📅",
                  title: "Jadwal Kuliah",
                  desc: "Lihat jadwal perkuliahan mingguan beserta ruang dan dosen pengampu.",
                },
                {
                  icon: "📊",
                  title: "KHS & Transkrip",
                  desc: "Pantau nilai dan IPK semester dengan tampilan yang intuitif.",
                },
                {
                  icon: "👨‍🏫",
                  title: "Portal Dosen",
                  desc: "Input nilai mahasiswa, kelola kelas, dan lihat daftar peserta kuliah.",
                },
                {
                  icon: "🛠️",
                  title: "Panel Admin",
                  desc: "Kelola user, mata kuliah, dan pengaturan akademik.",
                },
                {
                  icon: "🔒",
                  title: "Aman & Modern",
                  desc: "Autentikasi session terenkripsi, dibangun dengan Next.js & TypeScript.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition"
                >
                  <div className="text-4xl mb-3">{f.icon}</div>
                  <h4 className="font-semibold text-lg mb-2 text-slate-900">
                    {f.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm">
          © {new Date().getFullYear()} SIAK Kampus · Dibangun dengan Next.js,
          TypeScript, Tailwind, dan Prisma.
        </div>
      </footer>
    </div>
  );
}

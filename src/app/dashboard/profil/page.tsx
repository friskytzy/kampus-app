import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function ProfilPage() {
  const session = await requireSession();
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return null;

  const rows: { label: string; value: string }[] = [
    { label: "Nama Lengkap", value: user.name },
    { label: "Email", value: user.email },
    { label: "Peran", value: roleLabel(user.role) },
  ];
  if (user.nim) rows.push({ label: "NIM", value: user.nim });
  if (user.nip) rows.push({ label: "NIP", value: user.nip });
  if (user.prodi) rows.push({ label: "Program Studi", value: user.prodi });
  if (user.angkatan) rows.push({ label: "Angkatan", value: String(user.angkatan) });
  rows.push({
    label: "Terdaftar sejak",
    value: new Date(user.createdAt).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Profil Saya</h1>
      <p className="text-slate-600 mb-8">
        Informasi akun dan identitas akademik Anda.
      </p>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 bg-gradient-to-br from-blue-700 to-blue-900 text-white flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl">
            {user.role === "MAHASISWA" ? "👨‍🎓" : user.role === "DOSEN" ? "👨‍🏫" : "👤"}
          </div>
          <div>
            <div className="text-2xl font-bold">{user.name}</div>
            <div className="text-blue-100">{roleLabel(user.role)}</div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100">
          {rows.map((r) => (
            <div
              key={r.label}
              className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              <dt className="text-sm text-slate-500">{r.label}</dt>
              <dd className="sm:col-span-2 text-sm font-medium text-slate-900">
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function roleLabel(role: string) {
  if (role === "MAHASISWA") return "Mahasiswa";
  if (role === "DOSEN") return "Dosen";
  return "Administrator";
}

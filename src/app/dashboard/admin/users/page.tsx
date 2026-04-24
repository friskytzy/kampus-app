import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function AdminUsersPage() {
  await requireRole(["ADMIN"]);
  const users = await prisma.user.findMany({
    orderBy: [{ role: "asc" }, { name: "asc" }],
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Kelola User</h1>
      <p className="text-slate-600 mb-8">
        Daftar seluruh pengguna sistem: mahasiswa, dosen, dan admin.
      </p>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-left">Nama</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">NIM / NIP</th>
                <th className="px-4 py-3 text-left">Prodi</th>
                <th className="px-4 py-3 text-center">Angkatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className={rolePill(u.role)}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {u.name}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{u.email}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700">
                    {u.nim ?? u.nip ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{u.prodi ?? "-"}</td>
                  <td className="px-4 py-3 text-center text-slate-700">
                    {u.angkatan ?? "-"}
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

function rolePill(role: string) {
  const base =
    "inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold";
  if (role === "ADMIN") return `${base} bg-purple-100 text-purple-800`;
  if (role === "DOSEN") return `${base} bg-blue-100 text-blue-800`;
  return `${base} bg-green-100 text-green-800`;
}

import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { logout } from "../login/actions";

type NavItem = { href: string; label: string; icon: string };

const navFor = (role: string): NavItem[] => {
  const common: NavItem[] = [
    { href: "/dashboard", label: "Beranda", icon: "🏠" },
    { href: "/dashboard/profil", label: "Profil", icon: "👤" },
  ];
  if (role === "MAHASISWA") {
    return [
      ...common,
      { href: "/dashboard/mata-kuliah", label: "Mata Kuliah", icon: "📚" },
      { href: "/dashboard/krs", label: "KRS", icon: "📝" },
      { href: "/dashboard/jadwal", label: "Jadwal Kuliah", icon: "📅" },
      { href: "/dashboard/khs", label: "KHS & Nilai", icon: "📊" },
    ];
  }
  if (role === "DOSEN") {
    return [
      ...common,
      { href: "/dashboard/kelas", label: "Kelas Diampu", icon: "🧑‍🏫" },
      { href: "/dashboard/jadwal", label: "Jadwal Mengajar", icon: "📅" },
    ];
  }
  // ADMIN
  return [
    ...common,
    { href: "/dashboard/admin/users", label: "Kelola User", icon: "👥" },
    { href: "/dashboard/admin/mata-kuliah", label: "Kelola Mata Kuliah", icon: "📚" },
  ];
};

const roleLabel: Record<string, string> = {
  MAHASISWA: "Mahasiswa",
  DOSEN: "Dosen",
  ADMIN: "Administrator",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();
  const items = navFor(session.role);

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-50">
      <aside className="md:w-64 bg-white border-r border-slate-200 md:min-h-screen flex md:flex-col">
        <div className="p-5 border-b border-slate-200 md:block">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center text-xl">
              🎓
            </div>
            <div>
              <div className="font-bold text-slate-900">SIAK Kampus</div>
              <div className="text-xs text-slate-500">
                {roleLabel[session.role]}
              </div>
            </div>
          </Link>
        </div>
        <nav className="p-3 flex-1 flex md:flex-col gap-1 overflow-x-auto">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-700 hover:bg-blue-50 hover:text-blue-800 text-sm font-medium whitespace-nowrap"
            >
              <span className="text-base">{i.icon}</span>
              <span>{i.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-200 hidden md:block">
          <div className="text-xs text-slate-500 px-3 mb-2">Masuk sebagai</div>
          <div className="px-3 text-sm font-medium text-slate-900 truncate">
            {session.name}
          </div>
          <form action={logout} className="mt-3">
            <button
              type="submit"
              className="w-full text-left px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50 font-medium"
            >
              🚪 Keluar
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}

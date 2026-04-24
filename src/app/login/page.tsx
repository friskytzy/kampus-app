import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <Link
          href="/"
          className="text-sm text-slate-500 hover:text-slate-700 mb-6 inline-block"
        >
          ← Kembali ke beranda
        </Link>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center text-2xl">
            🎓
          </div>
          <div>
            <h1 className="font-bold text-xl text-slate-900">SIAK Kampus</h1>
            <p className="text-sm text-slate-500">Masuk ke akun Anda</p>
          </div>
        </div>

        <LoginForm />

        <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200 text-sm">
          <div className="font-semibold text-slate-700 mb-2">Akun demo:</div>
          <ul className="space-y-1 text-slate-600 font-mono text-xs">
            <li>👨‍🎓 arjen@student.kampus.ac.id / mhs123</li>
            <li>👨‍🏫 budi.santoso@kampus.ac.id / dosen123</li>
            <li>👤 admin@kampus.ac.id / admin123</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

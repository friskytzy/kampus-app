import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.enrollment.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  // Admin
  await prisma.user.create({
    data: {
      email: "admin@kampus.ac.id",
      name: "Administrator SIAK",
      passwordHash: hash("admin123"),
      role: "ADMIN",
    },
  });

  // Dosen
  const dosen1 = await prisma.user.create({
    data: {
      email: "budi.santoso@kampus.ac.id",
      name: "Dr. Budi Santoso, M.Kom.",
      passwordHash: hash("dosen123"),
      role: "DOSEN",
      nip: "198501012010121001",
      prodi: "Teknik Informatika",
    },
  });

  const dosen2 = await prisma.user.create({
    data: {
      email: "siti.aminah@kampus.ac.id",
      name: "Prof. Siti Aminah, Ph.D.",
      passwordHash: hash("dosen123"),
      role: "DOSEN",
      nip: "197203151998032002",
      prodi: "Teknik Informatika",
    },
  });

  const dosen3 = await prisma.user.create({
    data: {
      email: "andi.wijaya@kampus.ac.id",
      name: "Andi Wijaya, S.T., M.T.",
      passwordHash: hash("dosen123"),
      role: "DOSEN",
      nip: "199001102018011001",
      prodi: "Sistem Informasi",
    },
  });

  // Mahasiswa
  const mhs1 = await prisma.user.create({
    data: {
      email: "arjen@student.kampus.ac.id",
      name: "Arjen Roben",
      passwordHash: hash("mhs123"),
      role: "MAHASISWA",
      nim: "2021010001",
      prodi: "Teknik Informatika",
      angkatan: 2021,
    },
  });

  const mhs2 = await prisma.user.create({
    data: {
      email: "dewi@student.kampus.ac.id",
      name: "Dewi Lestari",
      passwordHash: hash("mhs123"),
      role: "MAHASISWA",
      nim: "2021010002",
      prodi: "Teknik Informatika",
      angkatan: 2021,
    },
  });

  const mhs3 = await prisma.user.create({
    data: {
      email: "rizki@student.kampus.ac.id",
      name: "Rizki Pratama",
      passwordHash: hash("mhs123"),
      role: "MAHASISWA",
      nim: "2022010015",
      prodi: "Sistem Informasi",
      angkatan: 2022,
    },
  });

  // Courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        code: "IF3101",
        name: "Algoritma dan Struktur Data",
        sks: 3,
        semester: 3,
        hari: "Senin",
        jamMulai: "08:00",
        jamSelesai: "10:30",
        ruang: "Lab Komputer 1",
        deskripsi: "Mempelajari konsep dasar algoritma dan struktur data seperti array, linked list, stack, queue, tree, dan graph.",
        dosenId: dosen1.id,
      },
    }),
    prisma.course.create({
      data: {
        code: "IF3201",
        name: "Basis Data",
        sks: 3,
        semester: 3,
        hari: "Selasa",
        jamMulai: "10:00",
        jamSelesai: "12:30",
        ruang: "Ruang 301",
        deskripsi: "Pengenalan konsep basis data relasional, normalisasi, SQL, dan desain skema.",
        dosenId: dosen2.id,
      },
    }),
    prisma.course.create({
      data: {
        code: "IF3301",
        name: "Pemrograman Web",
        sks: 3,
        semester: 5,
        hari: "Rabu",
        jamMulai: "13:00",
        jamSelesai: "15:30",
        ruang: "Lab Komputer 2",
        deskripsi: "Pengembangan aplikasi web modern dengan HTML, CSS, JavaScript, dan framework seperti React/Next.js.",
        dosenId: dosen1.id,
      },
    }),
    prisma.course.create({
      data: {
        code: "IF3401",
        name: "Kecerdasan Buatan",
        sks: 3,
        semester: 5,
        hari: "Kamis",
        jamMulai: "08:00",
        jamSelesai: "10:30",
        ruang: "Ruang 402",
        deskripsi: "Pengenalan AI, machine learning, neural network, dan aplikasi praktisnya.",
        dosenId: dosen2.id,
      },
    }),
    prisma.course.create({
      data: {
        code: "SI3101",
        name: "Analisis dan Perancangan Sistem",
        sks: 3,
        semester: 3,
        hari: "Jumat",
        jamMulai: "09:00",
        jamSelesai: "11:30",
        ruang: "Ruang 205",
        deskripsi: "Metodologi analisis kebutuhan dan perancangan sistem informasi.",
        dosenId: dosen3.id,
      },
    }),
    prisma.course.create({
      data: {
        code: "UM1001",
        name: "Pendidikan Kewarganegaraan",
        sks: 2,
        semester: 1,
        hari: "Senin",
        jamMulai: "13:00",
        jamSelesai: "14:40",
        ruang: "Ruang 101",
        deskripsi: "Mata kuliah umum wajib.",
        dosenId: dosen3.id,
      },
    }),
  ]);

  // Enrollments with grades for some
  await prisma.enrollment.create({
    data: {
      studentId: mhs1.id,
      courseId: courses[0].id,
      nilaiAngka: 85,
      nilaiHuruf: "A",
    },
  });
  await prisma.enrollment.create({
    data: {
      studentId: mhs1.id,
      courseId: courses[1].id,
      nilaiAngka: 78,
      nilaiHuruf: "AB",
    },
  });
  await prisma.enrollment.create({
    data: {
      studentId: mhs1.id,
      courseId: courses[2].id,
    },
  });
  await prisma.enrollment.create({
    data: {
      studentId: mhs2.id,
      courseId: courses[0].id,
      nilaiAngka: 90,
      nilaiHuruf: "A",
    },
  });
  await prisma.enrollment.create({
    data: {
      studentId: mhs2.id,
      courseId: courses[3].id,
    },
  });
  await prisma.enrollment.create({
    data: {
      studentId: mhs3.id,
      courseId: courses[4].id,
      nilaiAngka: 82,
      nilaiHuruf: "A",
    },
  });

  console.log("✅ Seed selesai!");
  console.log("\nAkun demo:");
  console.log("  Admin    : admin@kampus.ac.id / admin123");
  console.log("  Dosen    : budi.santoso@kampus.ac.id / dosen123");
  console.log("  Mahasiswa: arjen@student.kampus.ac.id / mhs123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

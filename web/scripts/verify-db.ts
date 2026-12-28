import dotenv from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma";
import { formatDbDate, formatDbTime } from "../src/lib/serialize";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || connectionString.includes("YOUR_PASSWORD")) {
    console.error(
      "ERROR: Please set your real PostgreSQL password in web/.env.local (DATABASE_URL) first."
    );
    process.exit(1);
  }

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    const [
      users,
      classes,
      students,
      rooms,
      benches,
      exams,
      registrations,
      allocations,
    ] = await Promise.all([
      prisma.auth_user.findMany({
        select: {
          id: true,
          username: true,
          is_staff: true,
          is_superuser: true,
          is_active: true,
          password: true,
        },
      }),
      prisma.schoolClass.count(),
      prisma.student.count(),
      prisma.room.count(),
      prisma.bench.count(),
      prisma.exam.findMany({ orderBy: { id: "asc" } }),
      prisma.examRegistration.count(),
      prisma.allocation.count(),
    ]);

    console.log("PostgreSQL connectivity via Prisma: OK");
    console.log("Row counts:");
    console.log(`  auth_user:             ${users.length}`);
    console.log(`  core_schoolclass:      ${classes}`);
    console.log(`  core_student:          ${students}`);
    console.log(`  core_room:             ${rooms}`);
    console.log(`  core_bench:            ${benches}`);
    console.log(`  core_exam:             ${exams.length}`);
    console.log(`  core_examregistration: ${registrations}`);
    console.log(`  core_allocation:       ${allocations}`);

    if (exams.length > 0) {
      console.log("\nSample exam serialization (UTC-safe):");
      for (const ex of exams.slice(0, 3)) {
        console.log(
          `  id=${ex.id.toString()} subject="${ex.subject}" date=${formatDbDate(ex.exam_date)} time=${formatDbTime(ex.start_time)}-${formatDbTime(ex.end_time)}`
        );
      }
    }

    if (users.length > 0) {
      console.log("\nAuth users:");
      for (const u of users) {
        console.log(
          `  id=${u.id} username=${u.username} staff=${u.is_staff} superuser=${u.is_superuser} active=${u.is_active} algo=${u.password.split("$")[0]}`
        );
      }
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Database verification failed:", err);
  process.exit(1);
});

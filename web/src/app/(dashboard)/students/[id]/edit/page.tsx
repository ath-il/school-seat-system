import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { StudentForm } from "@/components/modules/student-form";
import { NotFoundError } from "@/lib/errors";
import { listAllClassOptions } from "@/server/services/class.service";
import { getStudentById } from "@/server/services/student.service";

export const dynamic = "force-dynamic";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let student;
  try {
    student = await getStudentById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }
  const classes = await listAllClassOptions();

  return (
    <div>
      <PageHeader
        title={`Edit Student — ${student.displayName}`}
        description="Update student name, roll number, or assigned class."
      />
      <StudentForm mode="edit" classes={classes} initialData={student} />
    </div>
  );
}

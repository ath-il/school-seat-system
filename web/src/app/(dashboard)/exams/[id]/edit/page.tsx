import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { ExamForm } from "@/components/modules/exam-form";
import { NotFoundError } from "@/lib/errors";
import { listAllClassOptions } from "@/server/services/class.service";
import { getExamById } from "@/server/services/exam.service";

export const dynamic = "force-dynamic";

export default async function EditExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let exam;
  let classes;
  try {
    [exam, classes] = await Promise.all([
      getExamById(id),
      listAllClassOptions(),
    ]);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  return (
    <div>
      <PageHeader
        title={`Edit Exam — ${exam.subject}`}
        description="Update subject, date, time slot, session, or eligible classes."
      />
      <ExamForm mode="edit" initialData={exam} classes={classes} />
    </div>
  );
}

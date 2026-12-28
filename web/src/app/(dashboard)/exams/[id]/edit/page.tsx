import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { ExamForm } from "@/components/modules/exam-form";
import { NotFoundError } from "@/lib/errors";
import { getExamById } from "@/server/services/exam.service";

export const dynamic = "force-dynamic";

export default async function EditExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let exam;
  try {
    exam = await getExamById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  return (
    <div>
      <PageHeader
        title={`Edit Exam — ${exam.subject}`}
        description="Update subject, date, or time slot."
      />
      <ExamForm mode="edit" initialData={exam} />
    </div>
  );
}

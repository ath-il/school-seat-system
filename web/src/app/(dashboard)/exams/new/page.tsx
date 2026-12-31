import { PageHeader } from "@/components/shared/page-header";
import { ExamForm } from "@/components/modules/exam-form";
import { listAllClassOptions } from "@/server/services/class.service";

export const dynamic = "force-dynamic";

export default async function NewExamPage() {
  const classes = await listAllClassOptions();

  return (
    <div>
      <PageHeader
        title="Create Exam"
        description="Schedule a new examination. Optionally assign a session and eligible classes for timetable integration."
      />
      <ExamForm mode="create" classes={classes} />
    </div>
  );
}

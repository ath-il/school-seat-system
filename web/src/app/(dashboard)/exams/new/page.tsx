import { PageHeader } from "@/components/shared/page-header";
import { ExamForm } from "@/components/modules/exam-form";

export default function NewExamPage() {
  return (
    <div>
      <PageHeader
        title="Create Exam"
        description="Schedule a new examination. End time must be later than start time."
      />
      <ExamForm mode="create" />
    </div>
  );
}

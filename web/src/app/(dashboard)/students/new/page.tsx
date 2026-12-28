import { PageHeader } from "@/components/shared/page-header";
import { StudentForm } from "@/components/modules/student-form";
import { listAllClassOptions } from "@/server/services/class.service";

export const dynamic = "force-dynamic";

export default async function NewStudentPage() {
  const classes = await listAllClassOptions();

  return (
    <div>
      <PageHeader
        title="Add Student"
        description="Enter student details. Roll numbers must be unique within the selected class."
      />
      <StudentForm mode="create" classes={classes} />
    </div>
  );
}

import { PageHeader } from "@/components/shared/page-header";
import { ClassForm } from "@/components/modules/class-form";

export default function NewClassPage() {
  return (
    <div>
      <PageHeader
        title="Add Class"
        description="Create a new class and section. Duplicate class/section pairs are rejected."
      />
      <ClassForm mode="create" />
    </div>
  );
}

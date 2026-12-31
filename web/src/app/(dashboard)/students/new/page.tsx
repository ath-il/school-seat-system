import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StudentForm } from "@/components/modules/student-form";
import { listAllClassOptions } from "@/server/services/class.service";

export const dynamic = "force-dynamic";

export default async function NewStudentPage() {
  const classes = await listAllClassOptions();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Add Student"
        description="Enter full student details. Roll numbers must be unique within the selected class."
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link href="/students/quick">
              <Zap className="h-4 w-4" />
              Switch to Quick Identification
            </Link>
          </Button>
        }
      />
      <StudentForm mode="create" classes={classes} />
    </div>
  );
}

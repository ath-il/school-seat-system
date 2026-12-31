import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { QuickStudentForm } from "@/components/modules/quick-student-form";
import { listAllClassOptions } from "@/server/services/class.service";

export const dynamic = "force-dynamic";

export default async function QuickStudentPage() {
  const classes = await listAllClassOptions();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Quick Student Identification"
        description="Identify students using only Roll Number and Class (single, bulk, or CSV). You can add full names later by editing any student."
        actions={
          <Button variant="outline" size="sm" asChild>
            <Link href="/students/new">
              <ArrowLeft className="h-4 w-4" />
              Switch to Full Student Details
            </Link>
          </Button>
        }
      />
      <QuickStudentForm classes={classes} />
    </div>
  );
}

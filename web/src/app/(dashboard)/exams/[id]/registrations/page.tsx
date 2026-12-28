import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { RegistrationManager } from "@/components/modules/registration-manager";
import { NotFoundError } from "@/lib/errors";
import { getExamRegistrationData } from "@/server/services/registration.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExamRegistrationManagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let data;
  try {
    data = await getExamRegistrationData(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const overCapacity = data.registrations.length > data.totalCapacity;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Exam Registration"
        description={
          <span>
            Subject: <strong className="text-foreground">{data.exam.subject}</strong> · Date:{" "}
            <strong className="text-foreground">
              {formatShortDate(data.exam.examDate)}
            </strong>{" "}
            · Time:{" "}
            <strong className="text-foreground">
              {data.exam.startTime} – {data.exam.endTime}
            </strong>
          </span>
        }
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/exams">
                <ArrowLeft className="h-4 w-4" />
                Back to Exams
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href={`/exams/${data.exam.id}/allocation`}>
                Manage Allocation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Registered Students"
          value={data.registrations.length}
          tone="primary"
        />
        <StatCard
          label="Total Seating Capacity"
          value={data.totalCapacity}
          tone="info"
        />
        <StatCard
          label="Unregistered Available"
          value={data.unregisteredStudents.length}
        />
      </div>

      {overCapacity ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>Capacity Warning:</strong> {data.registrations.length} students are registered, but total bench capacity is only {data.totalCapacity}. Add more rooms or benches before generating allocations.
          </span>
        </div>
      ) : null}

      <RegistrationManager
        examId={data.exam.id}
        examSubject={data.exam.subject}
        registrations={data.registrations}
        unregisteredStudents={data.unregisteredStudents}
      />
    </div>
  );
}

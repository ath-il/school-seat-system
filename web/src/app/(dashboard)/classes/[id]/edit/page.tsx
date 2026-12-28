import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { ClassForm } from "@/components/modules/class-form";
import { NotFoundError } from "@/lib/errors";
import { getClassById } from "@/server/services/class.service";

export const dynamic = "force-dynamic";

export default async function EditClassPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let item;
  try {
    item = await getClassById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  return (
    <div>
      <PageHeader
        title={`Edit Class — ${item.label}`}
        description="Update the class name or section."
      />
      <ClassForm mode="edit" initialData={item} />
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import type { AllocationStatus } from "@/types/dto";

export function AllocationStatusBadge({
  status,
  label,
}: {
  status: AllocationStatus;
  label: string;
}) {
  const variant =
    status === "allocated"
      ? "success"
      : status === "partial"
        ? "warning"
        : "secondary";
  return <Badge variant={variant}>{label}</Badge>;
}

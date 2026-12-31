"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function TimetableSyncButton({
  examId,
  examSubject,
  disabled,
}: {
  examId: string;
  examSubject: string;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [syncing, setSyncing] = React.useState(false);

  async function handleSync() {
    setSyncing(true);
    try {
      const res = await fetch(`/api/exams/${examId}/sync-eligible`, {
        method: "POST",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Failed to sync eligible students.");
        return;
      }
      if (data.addedCount > 0) {
        toast.success(
          `Registered ${data.addedCount} new eligible student(s) for ${examSubject}.`
        );
      } else {
        toast.info(
          `All ${data.totalEligible} eligible student(s) are already registered for ${examSubject}.`
        );
      }
      router.refresh();
    } catch {
      toast.error("Network error while syncing eligible students.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={disabled || syncing}
      onClick={handleSync}
    >
      {syncing ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <RefreshCw className="h-3.5 w-3.5" />
      )}
      Sync Eligible Students
    </Button>
  );
}

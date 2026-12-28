"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";

export function DeleteActionButton({
  endpoint,
  itemLabel,
  title,
  description,
  successMessage,
  size = "sm",
  label = "Delete",
}: {
  endpoint: string;
  itemLabel?: string;
  title: string;
  description: string;
  successMessage?: string;
  size?: "sm" | "default" | "icon";
  label?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function handleConfirm() {
    setLoading(true);
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        toast.error(data.error || `Failed to delete ${itemLabel ?? "item"}.`);
        return;
      }
      toast.success(data.message || successMessage || "Deleted successfully.");
      setOpen(false);
      router.refresh();
    } catch {
      toast.error("Network error while deleting. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size={size}
        onClick={() => setOpen(true)}
        className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
      >
        <Trash2 className="h-3.5 w-3.5" />
        {size === "icon" ? <span className="sr-only">{label}</span> : label}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        confirmLabel={label}
        variant="destructive"
        loading={loading}
        onConfirm={handleConfirm}
      />
    </>
  );
}

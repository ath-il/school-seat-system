"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[Dashboard Error]", error);
  }, [error]);

  return (
    <Card className="mx-auto mt-10 max-w-lg text-center">
      <CardContent className="space-y-4 py-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="text-lg font-semibold">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">
          We couldn&apos;t load this page. Make sure PostgreSQL is running and{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">
            web/.env.local
          </code>{" "}
          is configured.
        </p>
        <Button onClick={reset}>Try Again</Button>
      </CardContent>
    </Card>
  );
}

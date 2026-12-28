import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardNotFound() {
  return (
    <Card className="mx-auto mt-10 max-w-md text-center">
      <CardContent className="space-y-4 py-10">
        <p className="text-4xl font-bold text-muted-foreground">404</p>
        <h1 className="text-lg font-semibold">Record Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The page or record you requested does not exist or may have been removed.
        </p>
        <Button asChild>
          <Link href="/">Back to Dashboard</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

import { requirePageSession } from "@/server/auth/guards";
import { AppShell } from "@/components/layout/app-shell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requirePageSession();

  return (
    <AppShell
      user={{
        username: session.user.username,
        name: session.user.name,
        isStaff: session.user.isStaff,
        isSuperuser: session.user.isSuperuser,
      }}
    >
      {children}
    </AppShell>
  );
}

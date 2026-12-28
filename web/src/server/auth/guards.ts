import { getServerSession, type Session } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/server/auth/auth-options";
import { ForbiddenError, UnauthorizedError } from "@/lib/errors";

export async function getAuthSession(): Promise<Session | null> {
  return getServerSession(authOptions);
}

export async function requirePageSession(): Promise<Session> {
  const session = await getAuthSession();
  if (!session?.user) {
    redirect("/login");
  }
  return session;
}

export async function requireApiAdmin(): Promise<Session> {
  const session = await getAuthSession();
  if (!session?.user) {
    throw new UnauthorizedError("Please sign in to continue.");
  }
  if (!session.user.isStaff && !session.user.isSuperuser) {
    throw new ForbiddenError(
      "You do not have administrator permission for this action."
    );
  }
  return session;
}

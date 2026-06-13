import { cookies } from "next/headers";
import { db } from "@/lib/db";

const COOKIE = "evolve_user_id";

export async function getCurrentUser() {
  const store = await cookies();
  const id = store.get(COOKIE)?.value;
  if (!id) return null;
  return db.user.findUnique({ where: { id: parseInt(id, 10) } });
}

export async function setCurrentUser(userId: number) {
  const store = await cookies();
  store.set(COOKIE, String(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}
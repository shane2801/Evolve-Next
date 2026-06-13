import { setCurrentUser } from "@/lib/session";

export async function POST(req: Request) {
  const { userId } = await req.json();
  if (typeof userId !== "number") {
    return Response.json({ error: "userId required" }, { status: 400 });
  }
  await setCurrentUser(userId);
  return Response.json({ ok: true });
}
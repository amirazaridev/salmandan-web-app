import { TOKEN_COOKIE } from "@/server/auth/session-cookie";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET() {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  redirect("/login");
}

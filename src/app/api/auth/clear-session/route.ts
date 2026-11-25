import { TOKEN_COOKIE } from "@/shared/lib/api-server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET() {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  redirect("/login");
}

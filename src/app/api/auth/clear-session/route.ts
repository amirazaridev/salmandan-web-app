import { TOKEN_COOKIE } from "@/server/http/api-server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET() {
  const store = await cookies();
  store.delete(TOKEN_COOKIE);
  redirect("/login");
}

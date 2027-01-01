import { destroyUserSession, getUserSession } from "~/lib/session.server";
import type { Route } from "../+types/root";
import { redirect } from "react-router";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const session = await getUserSession(cookieHeader);

  throw redirect("/signin", {
    headers: { "Set-Cookie": await destroyUserSession(session) },
  });
}

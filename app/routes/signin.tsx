import AuthLayout from "~/features/auth/components/auth-layout";
import SigninForm from "~/features/auth/components/signin-form";
import type { Route } from "./+types/signin";
import { commitUserSession, getUserSession } from "~/lib/session.server";
import { redirect } from "react-router";
import { parseWithZod } from "@conform-to/zod/v4";
import { signinFormSchema } from "~/features/auth/schemas";
import { authWithPassword } from "~/features/auth/services.server";
import { env } from "cloudflare:workers";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const session = await getUserSession(cookieHeader);
  const userId = session.get("userId");
  if (userId) {
    throw redirect("/");
  }
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const submission = parseWithZod(formData, { schema: signinFormSchema });

  if (submission.status !== "success") {
    return { lastResult: submission.reply() };
  }

  const user = await authWithPassword(env.DATABASE, submission.value);

  if (!user) {
    return {
      lastResult: submission.reply({
        fieldErrors: { password: ["Your credentials is not correct."] },
      }),
    };
  }

  const cookieHeader = request.headers.get("Cookie");
  const session = await getUserSession(cookieHeader);

  session.set("userId", user.id);

  throw redirect("/", {
    headers: {
      "Set-Cookie": await commitUserSession(session),
    },
  });
}

export default function Signin({ actionData }: Route.ComponentProps) {
  return (
    <AuthLayout>
      <SigninForm lastResult={actionData?.lastResult} />
    </AuthLayout>
  );
}

import AuthLayout from "~/features/auth/components/auth-layout";
import SigninForm from "~/features/auth/components/signin-form";

export async function action() {
  return {};
}

export default function Signin() {
  return (
    <AuthLayout>
      <SigninForm />
    </AuthLayout>
  );
}

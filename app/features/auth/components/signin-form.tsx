import { getFormProps, getInputProps, useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { signinFormSchema } from "../schemas";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Field, FieldGroup } from "~/components/ui/field";
import { Button } from "~/components/ui/button";
import { FieldPassword, FieldText } from "~/components/fields/input";

export default function SigninForm() {
  const [form, fields] = useForm({
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: signinFormSchema });
    },
  });
  return (
    <form {...getFormProps(form)} method="post">
      <Card className="mx-auto max-w-96">
        <CardHeader>
          <CardTitle>Welcome Back!</CardTitle>
          <CardDescription>Sign in to your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FieldText
              field={fields.id}
              label="Login ID"
              placeholder="Your username, email or phone number."
            />
            <FieldPassword
              field={fields.password}
              label="Password"
              placeholder="Your password..."
            />
            <Field>
              <Button type="submit">Sign In</Button>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </form>
  );
}

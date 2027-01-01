import {
  getFormProps,
  getInputProps,
  useForm,
  type SubmissionResult,
} from "@conform-to/react";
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
import { useEffect } from "react";
import { Form, useNavigation } from "react-router";
import { Spinner } from "~/components/ui/spinner";

export default function SigninForm({
  lastResult,
}: {
  lastResult?: SubmissionResult<string[]>;
}) {
  const [form, fields] = useForm({
    lastResult: lastResult || null,
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: signinFormSchema });
    },
  });

  const navigation = useNavigation();

  return (
    <Form {...getFormProps(form)} method="post">
      <Card className="mx-auto max-w-96">
        <CardHeader>
          <CardTitle>Welcome Back!</CardTitle>
          <CardDescription>Sign in to your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FieldText
              field={fields.loginId}
              label="Login ID"
              inputProps={{
                placeholder: "Your username, email or phone number.",
                autoComplete: "username",
              }}
            />
            <FieldPassword
              field={fields.password}
              label="Password"
              inputProps={{
                placeholder: "Your password...",
                autoComplete: "current-password",
              }}
            />
            <Field>
              <Button type="submit" disabled={navigation.state !== "idle"}>
                Sign In {navigation.state === "submitting" && <Spinner />}
              </Button>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </Form>
  );
}

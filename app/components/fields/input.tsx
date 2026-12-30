import { EyeIcon, EyeOffIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import { useState } from "react";
import { getFieldProps } from "~/lib/conform";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { getInputProps, type FieldMetadata } from "@conform-to/react";
import { toFieldErrors } from "~/lib/utils";

export function FieldText({
  field,
  label,
  placeholder,
}: {
  field: FieldMetadata<string>;
  label?: string;
  placeholder?: string;
}) {
  return (
    <Field {...getFieldProps(field)}>
      {label && <FieldLabel htmlFor="id">{label}</FieldLabel>}
      <Input
        {...getInputProps(field, { type: "text" })}
        placeholder={placeholder}
      />
      <FieldError errors={toFieldErrors(field.errors)} />
    </Field>
  );
}

export function FieldPassword({
  field,
  label,
  placeholder,
}: {
  field: FieldMetadata<string>;
  label?: string;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <Field {...getFieldProps(field)}>
      {label && <FieldLabel htmlFor="id">{label}</FieldLabel>}
      <InputGroup>
        <InputGroupInput
          {...getInputProps(field, { type: show ? "text" : "password" })}
          placeholder={placeholder}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label={`${show ? "Hide" : "Show"} ${label?.toLowerCase()}`}
            title={`${show ? "Hide" : "Show"} ${label?.toLowerCase()}`}
            size="icon-xs"
            onClick={() => {
              setShow(!show);
            }}
          >
            {show ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <FieldError errors={toFieldErrors(field.errors)} />
    </Field>
  );
}

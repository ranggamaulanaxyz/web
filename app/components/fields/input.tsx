import { EyeIcon, EyeOffIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import React, { useState } from "react";
import { getFieldProps } from "~/lib/conform";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { getInputProps, type FieldMetadata } from "@conform-to/react";
import { cn, toFieldErrors } from "~/lib/utils";
import { Button } from "../ui/button";

export function FieldText({
  field,
  label,
  inputProps,
}: {
  field: FieldMetadata<string>;
  label?: string;
  inputProps?: React.ComponentProps<"input">;
}) {
  return (
    <Field {...getFieldProps(field)}>
      {label && <FieldLabel htmlFor={field.id}>{label}</FieldLabel>}
      <Input {...getInputProps(field, { type: "text" })} {...inputProps} />
      <FieldError errors={toFieldErrors(field.errors)} />
    </Field>
  );
}

export function FieldPassword({
  field,
  label,
  inputProps,
}: {
  field: FieldMetadata<string>;
  label?: string;
  inputProps?: React.ComponentProps<"input">;
}) {
  const [show, setShow] = useState(false);
  return (
    <Field {...getFieldProps(field)}>
      {label && <FieldLabel htmlFor={field.id}>{label}</FieldLabel>}
      <div className="relative">
        <Input
          {...getInputProps(field, { type: show ? "text" : "password" })}
          {...{
            className: cn(inputProps?.className, "pr-8"),
            ...inputProps,
          }}
        />
        <div className="absolute top-1/2 right-0 -translate-y-1/2">
          <Button
            aria-label={`${show ? "Hide" : "Show"} ${label?.toLowerCase()}`}
            title={`${show ? "Hide" : "Show"} ${label?.toLowerCase()}`}
            variant="ghost"
            size="icon"
            type="button"
            onClick={() => {
              setShow(!show);
            }}
          >
            {show ? <EyeOffIcon /> : <EyeIcon />}
          </Button>
        </div>
      </div>
      <FieldError errors={toFieldErrors(field.errors)} />
    </Field>
  );
}

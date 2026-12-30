import type { FieldMetadata } from "@conform-to/react";

export function getFieldProps<
  T extends Record<string, any> = Record<string, any>,
>(field: FieldMetadata<string, T, string[]>) {
  return {
    "data-invalid": !field.valid,
  };
}

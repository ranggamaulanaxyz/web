export { cn } from "cn";

export function toFieldErrors(errors?: string[]) {
  if (!errors) {
    return;
  }
  return errors.map((message) => ({
    message,
  }));
}

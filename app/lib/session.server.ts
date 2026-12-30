import { createUserSessionStorage } from "~/infrastructures/session.server";

export const {
  getSession: getUserSession,
  commitSession: commitUserSession,
  destroySession: destroyUserSession,
} = createUserSessionStorage();

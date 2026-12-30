import { createSessionStorage } from "react-router";

export function createDatabaseSessionStorage({ cookie }) {
  return createSessionStorage({
    cookie,
    async createData(data, expires) {
      return "a";
    },
  });
}

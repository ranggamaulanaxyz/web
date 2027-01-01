import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("signin", "routes/signin.tsx"),
  route("signout", "routes/signout.tsx"),
] satisfies RouteConfig;

import { AccessControlProvider } from "@refinedev/core";

export const accessControlProvider: AccessControlProvider = {
  can: async () => ({ can: !!localStorage.getItem("token") }),
};
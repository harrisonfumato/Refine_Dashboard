import { AuthBindings } from "@refinedev/core";
import axios from "axios";
import { API } from "../config";

const roleFromToken = (token: string): string[] => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    const r = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ?? payload.role ?? [];
    return Array.isArray(r) ? r : [r];
  } catch { return []; }
};

export const authProvider: AuthBindings = {
  login: async ({ email, password }) => {
    try {
      const { data } = await axios.post(`${API}/login`, { username: email, password });
      const roles = roleFromToken(data.token);
      if (!roles.includes("PlatformAdmin"))
        return { success: false, error: { name: "Forbidden", message: "This account is not an admin." } };
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify({ name: data.name ?? email, email, roles }));
      return { success: true, redirectTo: "/" };
    } catch (e: any) {
      const msg = e?.response?.data?.message ?? "Invalid email or password.";
      return { success: false, error: { name: "Login failed", message: msg } };
    }
  },
  logout: async () => {
    localStorage.removeItem("token"); localStorage.removeItem("user");
    return { success: true, redirectTo: "/login" };
  },
  check: async () => {
    const token = localStorage.getItem("token");
    return token ? { authenticated: true } : { authenticated: false, logout: true, redirectTo: "/login" };
  },
  onError: async (error) => {
    if (error?.statusCode === 401) return { logout: true, redirectTo: "/login", error };
    return { error };
  },
  getPermissions: async () => JSON.parse(localStorage.getItem("user") || "null")?.roles ?? [],
  getIdentity: async () => JSON.parse(localStorage.getItem("user") || "null"),
};
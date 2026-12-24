"use client";

import Link from "next/link";
import { useParams as useNextParams, usePathname, useRouter } from "next/navigation";

export { Link };

const routeStateStore = new Map();

function readRouteState(pathname) {
  if (routeStateStore.has(pathname)) {
    return routeStateStore.get(pathname);
  }
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(`pj_nav_state:${pathname}`);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
      // Ignore invalid JSON or storage restrictions
    }
  }
  return undefined;
}

export function useNavigate() {
  const router = useRouter();
  return (href, options) => {
    if (typeof href === "number") {
      if (href < 0) {
        router.back();
      }
      return;
    }
    if (options && "state" in options) {
      const cleanPath = String(href).split("?")[0].split("#")[0];
      routeStateStore.set(cleanPath, options.state);
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.setItem(
            `pj_nav_state:${cleanPath}`,
            JSON.stringify(options.state)
          );
        } catch {
          // Ignore storage quota / serialization issues
        }
      }
    }
    router.push(href);
  };
}

export function useLocation() {
  const pathname = usePathname();
  return { pathname, state: readRouteState(pathname) };
}

export function useParams() {
  return useNextParams();
}

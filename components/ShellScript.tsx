"use client";
import { useEffect } from "react";

/* Header mega menu, mobile drawer and cookie panel behaviour, shared by every page. */
export default function ShellScript() {
  useEffect(() => {
    import("@/components/site/shell-script").then((m) => m.default());
  }, []);
  return null;
}

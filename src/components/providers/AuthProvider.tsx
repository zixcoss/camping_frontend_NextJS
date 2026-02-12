"use client";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    initialization();
  }, []);

  const initialization = () => {
    if (path == "/") {
      router.push("/camp");
      return;
    }
  };
  return <div>{children}</div>;
}

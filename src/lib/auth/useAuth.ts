"use client";

import { useEffect, useState } from "react";
import { getCurrentUser, refreshAccessToken } from "@/lib/api/auth";
import { useRouter } from "next/navigation";

export function useAuth() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  

  useEffect(() => {
    async function check() {
      try {
        // try normal user fetch
        const u = await getCurrentUser();
        setUser(u);
      } catch {
        // auto refresh access token
        const newToken = await refreshAccessToken();
        if (!newToken) {
          router.push("/login");
          return;
        }

        // retry getting user
        const u2 = await getCurrentUser();
        setUser(u2);
      }
      setLoading(false);
    }

    check();
  }, []);

  return { user, loading };
}

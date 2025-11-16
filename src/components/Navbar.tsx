"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/lib/api/auth";
import { useAuth } from "@/lib/auth/useAuth";

export default function Navbar() {
  const { user } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logoutUser();
    } catch (e) {
      // ignore
    } finally {
      router.push("/login");
    }
  }

  return (
    <nav className="p-4 bg-gray-800/80 dark:bg-gray-900/90 border-b border-gray-700/50 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-3xl mx-auto flex justify-between items-center text-gray-50">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-blue-500">TaskFlow</span>
          <span className="text-sm text-gray-300 hidden sm:inline">— your smart todo</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-200 truncate max-w-[180px]">{user?.name ?? user?.email}</div>
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { removeToken } from "@/lib/auth";

export default function Navbar() {
  const router = useRouter();

  function handleLogout() {
    removeToken();
    router.push("/login");
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link href="/posts" className="text-lg font-bold text-blue-600">
          스터디 플랫폼
        </Link>
        <Link href="/posts" className="text-sm text-gray-600 hover:text-gray-900">
          게시판
        </Link>
        <Link href="/rooms" className="text-sm text-gray-600 hover:text-gray-900">
          스터디룸
        </Link>
      </div>
      <button
        onClick={handleLogout}
        className="text-sm text-gray-500 hover:text-red-500 transition-colors"
      >
        로그아웃
      </button>
    </nav>
  );
}

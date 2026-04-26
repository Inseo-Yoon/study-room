"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { postsApi } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";

type Post = {
  id: number;
  title: string;
  content: string;
  nickname: string;
  view_count: number;
  like_count: number;
  created_at: string;
};

export default function PostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }
    postsApi.getAll().then((data) => {
      setPosts(data as Post[]);
      setLoading(false);
    });
  }, [router]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold">게시판</h1>
          <Link
            href="/posts/new"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            글쓰기
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-400 text-sm text-center py-16">불러오는 중...</p>
        ) : posts.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-16">아직 게시글이 없어요.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/posts/${post.id}`}
                  className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-5 py-4 hover:border-blue-300 transition-colors"
                >
                  <div>
                    <p className="font-medium text-sm">{post.title}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {post.nickname} · {new Date(post.created_at).toLocaleDateString("ko-KR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>조회 {post.view_count}</span>
                    <span>좋아요 {post.like_count}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

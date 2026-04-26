"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { roomsApi } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";

type Room = {
  id: number;
  name: string;
  capacity: number;
  location: string;
};

export default function RoomsPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }
    roomsApi.getAll().then((data) => {
      setRooms(data as Room[]);
      setLoading(false);
    });
  }, [router]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-xl font-bold mb-6">스터디룸</h1>

        {loading ? (
          <p className="text-gray-400 text-sm text-center py-16">불러오는 중...</p>
        ) : rooms.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-16">등록된 스터디룸이 없어요.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rooms.map((room) => (
              <li
                key={room.id}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-blue-300 transition-colors"
              >
                <p className="font-semibold text-base">{room.name}</p>
                <p className="text-sm text-gray-500 mt-1">{room.location}</p>
                <p className="text-sm text-gray-400 mt-1">최대 {room.capacity}명</p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

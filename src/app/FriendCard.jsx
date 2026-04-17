"use client";
import Image from "next/image";
import Link from "next/link";

const FriendCard = ({ friends }) => {

  return (
    <Link href={`/friends/${friends.id}`}>
      <div className="bg-green-800 text-center py-6 rounded-xl shadow hover:scale-105 transition">

        {/* Image (safe fallback) */}
        <Image
          width={80}
          height={80}
          className="rounded-full mx-auto"
          src={friends.picture || "/default-avatar.png"}
          alt={friends.name || "friend image"}
        />

        <h2 className="text-xl font-semibold mt-2">{friends.name}</h2>

        <p className="text-sm text-gray-600">
          {friends.days_since_contact} days ago
        </p>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-1 mt-2">
          {friends.tags?.map((tag, index) => (
            <span key={index} className="badge bg-[#CBFADB] text-black">
              {tag}
            </span>
          ))}
        </div>

        {/* Status */}
        <div
          className={`badge mt-2 capitalize ${
            friends.status === "recent"
              ? "bg-green-500 text-white"
              : friends.status === "overdue"
              ? "bg-red-500 text-white"
              : friends.status === "due"
              ? "bg-yellow-500 text-black"
              : ""
          }`}
        >
          {friends.status}
        </div>
      </div>
    </Link>
  );
};

export default FriendCard;
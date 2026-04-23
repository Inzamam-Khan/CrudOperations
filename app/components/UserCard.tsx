"use client";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserCard({ user }: { user: User }) {
  const router = useRouter();

  return (
    <div className="group flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-5 py-4 hover:bg-white/10 hover:border-indigo-500/40 transition-all duration-200">
      {/* Avatar + Info */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">
            {user.name}
          </p>
          <p className="text-white/40 text-xs mt-0.5 font-mono">{user.email}</p>
        </div>
      </div>

      {/* ID badge + Button */}
      <div className="flex items-center gap-3">
        <span className="text-white/20 font-mono text-xs hidden sm:block">
          #{String(user.id).padStart(3, "0")}
        </span>
        <button
          onClick={() => router.push(`/users/${user.id}`)}
          className="text-xs font-mono bg-indigo-600/80 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-all duration-150 group-hover:shadow-lg group-hover:shadow-indigo-500/20"
        >
          View →
        </button>
      </div>
    </div>
  );
}

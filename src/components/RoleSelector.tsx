"use client";

import { User } from "@/lib/types";
import { UserCircle, ShieldCheck } from "lucide-react";

interface RoleSelectorProps {
    currentUser: User;
    onUserChange: (user: User) => void;
    users: User[];
}

export function RoleSelector({ currentUser, onUserChange, users }: RoleSelectorProps) {
    return (
        <div className="flex items-center gap-1.5 md:gap-3 bg-zinc-100/50 p-1 rounded-xl border border-zinc-200">
            {users.map((user) => {
                const isActive = currentUser.id === user.id;
                return (
                    <button
                        key={user.id}
                        onClick={() => onUserChange(user)}
                        className={`
              flex items-center gap-2 px-2 md:px-4 py-1.5 md:py-2 rounded-lg transition-all duration-200
              ${isActive
                                ? "bg-zinc-900 text-white shadow-md"
                                : "text-zinc-500 hover:bg-zinc-200"}
            `}
                    >
                        {user.role === "Creator" ? (
                            <UserCircle className="w-4 h-4" />
                        ) : (
                            <ShieldCheck className="w-4 h-4" />
                        )}
                        <span className="font-medium text-xs md:text-sm hidden sm:inline-block">
                            {user.name.split(" ")[0]}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

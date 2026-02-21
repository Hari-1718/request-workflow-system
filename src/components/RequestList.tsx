"use client";

import { Request, RequestStatus, Role } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import {
    Send,
    CheckCircle2,
    XCircle,
    Ban,
    Clock,
    User,
    Calendar,
    ChevronRight,
    MoreVertical
} from "lucide-react";
import { useState } from "react";

interface RequestListProps {
    requests: Request[];
    currentUserId: string;
    currentUserRole: Role;
    onUpdate: () => void;
}

export function RequestList({ requests, currentUserId, currentUserRole, onUpdate }: RequestListProps) {
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const updateStatus = async (id: string, newStatus: RequestStatus) => {
        setUpdatingId(id);
        try {
            const response = await fetch(`/api/requests/${id}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus, userId: currentUserId }),
            });

            if (!response.ok) {
                const data = await response.json();
                alert(data.error || "Failed to update status");
            } else {
                onUpdate();
            }
        } catch (err) {
            alert("Something went wrong");
        } finally {
            setUpdatingId(null);
        }
    };

    if (requests.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-6 bg-white rounded-2xl border border-dashed border-zinc-300">
                <Clock className="w-12 h-12 text-zinc-300 mb-4" />
                <h3 className="text-lg font-semibold text-zinc-900">No requests found</h3>
                <p className="text-zinc-500 text-sm">Create a new request to get started.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {requests.map((req) => (
                <div
                    key={req.id}
                    className="group bg-white rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                    <div className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                                    {req.title}
                                </h3>
                                <div className="flex items-center gap-4 text-xs text-zinc-500">
                                    <span className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        {req.createdBy}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {new Date(req.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            <StatusBadge status={req.status} />
                        </div>

                        <p className="text-zinc-600 text-sm mb-6 line-clamp-2">
                            {req.description}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-zinc-50 font-medium">
                            <div className="flex gap-2">
                                {/* Creator Actions */}
                                {currentUserRole === "Creator" && req.status === "Draft" && (
                                    <button
                                        onClick={() => updateStatus(req.id, "Submitted")}
                                        disabled={updatingId === req.id}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white text-xs rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-50"
                                    >
                                        <Send className="w-3 h-3" />
                                        Submit
                                    </button>
                                )}

                                {currentUserRole === "Creator" && (req.status === "Draft" || req.status === "Submitted") && (
                                    <button
                                        onClick={() => updateStatus(req.id, "Cancelled")}
                                        disabled={updatingId === req.id}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 text-zinc-600 text-xs rounded-lg hover:bg-zinc-200 transition-colors disabled:opacity-50"
                                    >
                                        <Ban className="w-3 h-3" />
                                        Cancel
                                    </button>
                                )}

                                {/* Reviewer Actions */}
                                {currentUserRole === "Reviewer" && req.status === "Submitted" && (
                                    <>
                                        <button
                                            onClick={() => updateStatus(req.id, "Approved")}
                                            disabled={updatingId === req.id}
                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-xs rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
                                        >
                                            <CheckCircle2 className="w-3 h-3" />
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => updateStatus(req.id, "Rejected")}
                                            disabled={updatingId === req.id}
                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 text-white text-xs rounded-lg hover:bg-rose-700 transition-colors disabled:opacity-50"
                                        >
                                            <XCircle className="w-3 h-3" />
                                            Reject
                                        </button>
                                    </>
                                )}
                            </div>

                            <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

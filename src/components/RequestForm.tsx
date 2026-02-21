"use client";

import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";

interface RequestFormProps {
    userId: string;
    onSuccess: () => void;
}

export function RequestForm({ userId, onSuccess }: RequestFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/requests", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-id": userId,
                },
                body: JSON.stringify({ title, description }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Failed to create request");
            }

            setTitle("");
            setDescription("");
            onSuccess();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100 bg-zinc-50/50">
                <h2 className="text-lg font-semibold text-zinc-900 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-indigo-600" />
                    Create New Request
                </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        placeholder="Enter request title..."
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all min-h-[100px]"
                        placeholder="Describe your request..."
                        required
                    />
                </div>
                {error && <p className="text-sm text-rose-600 font-medium">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-zinc-900 text-white font-semibold py-2.5 rounded-lg hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        "Create Draft"
                    )}
                </button>
            </form>
        </div>
    );
}

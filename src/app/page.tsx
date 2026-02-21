"use client";

import { useEffect, useState } from "react";
import { User, Request, Role } from "@/lib/types";
import { RequestForm } from "@/components/RequestForm";
import { RequestList } from "@/components/RequestList";
import { RoleSelector } from "@/components/RoleSelector";
import { LayoutDashboard, History, Layers2, Activity, Clock } from "lucide-react";

export default function Home() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      // Get users (simulated)
      const usersRes = await fetch("/api/requests"); // In our simple app, we can get users from some endpoint or just hardcode if needed
      // Actually, our API /api/requests returns requests. Let's fetch from store if we had an endpoint.
      // For now, I'll simulate the users based on what's in store.ts
      const mockUsers: User[] = [
        { id: "user-1", name: "Alice (Creator)", role: "Creator" },
        { id: "user-2", name: "Bob (Reviewer)", role: "Reviewer" },
      ];
      setUsers(mockUsers);
      if (!currentUser) setCurrentUser(mockUsers[0]);

      // Get requests
      const requestsRes = await fetch("/api/requests");
      const requestsData = await requestsRes.json();
      setRequests(requestsData);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !currentUser) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-zinc-200 border-t-zinc-900 rounded-full animate-spin" />
          <p className="text-zinc-500 font-medium animate-pulse">Initializing Workflow...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 border-t-8 border-zinc-900">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-10 backdrop-blur-md bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-zinc-900 p-1.5 sm:p-2 rounded-lg">
              <Layers2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="hidden min-[400px]:block">
              <h1 className="text-sm sm:text-xl font-bold tracking-tight">FlowSystem</h1>
              <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Request Management</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <RoleSelector
              currentUser={currentUser}
              onUserChange={setCurrentUser}
              users={users}
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Stats & Creation */}
          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900">
                Manage your <span className="text-indigo-600">workload.</span>
              </h2>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Seamlessly create, track, and approve organizational requests with real-time workflow enforcement.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white p-3 sm:p-4 rounded-2xl border border-zinc-200 shadow-sm">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500 mb-2" />
                <p className="text-xl sm:text-2xl font-bold">{requests.length}</p>
                <p className="text-[10px] sm:text-xs text-zinc-400 font-medium">Total Requests</p>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-2xl border border-zinc-200 shadow-sm">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 mb-2" />
                <p className="text-xl sm:text-2xl font-bold">
                  {requests.filter(r => r.status === 'Submitted' || r.status === 'Draft').length}
                </p>
                <p className="text-[10px] sm:text-xs text-zinc-400 font-medium">Pending Action</p>
              </div>
            </div>


            {currentUser.role === "Creator" && (
              <RequestForm userId={currentUser.id} onSuccess={fetchData} />
            )}

            {currentUser.role === "Reviewer" && (
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="text-indigo-900 font-bold mb-2">Reviewer Mode</h3>
                <p className="text-indigo-700 text-sm leading-relaxed">
                  You have administrative privileges to Approve or Reject submitted requests. Always verify implementation details before action.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: List */}
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                Active Requests
                <span className="px-2 py-0.5 bg-zinc-200 text-zinc-700 text-[10px] rounded-full uppercase tracking-tighter">
                  Real-time
                </span>
              </h2>
              <div className="flex gap-2">
                <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 transition-colors">
                  Filter
                </button>
                <button className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 transition-colors">
                  Sort
                </button>
              </div>
            </div>

            <RequestList
              requests={requests}
              currentUserId={currentUser.id}
              currentUserRole={currentUser.role}
              onUpdate={fetchData}
            />
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-400 font-medium">
        <p>© 2026 FlowSystem Enterprise. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-zinc-900 transition-colors">Security</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Terms</a>
        </div>
      </footer>
    </div>
  );
}

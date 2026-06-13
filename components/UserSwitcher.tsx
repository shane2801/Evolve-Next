"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type User = { id: number; name: string; role: string };

export function UserSwitcher({
  currentUserId,
  currentUserName,
}: {
  currentUserId: number | null;
  currentUserName: string | null;
}) {
  const [users, setUsers] = useState<User[]>([]);
  const [switching, setSwitching] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/dev/users").then((r) => r.json()).then(setUsers).catch(() => setUsers([]));
  }, []);

  async function switchTo(id: number) {
    if (!id || switching) return;
    setSwitching(true);
    const res = await fetch("/api/auth/switch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: id }),
    });
    if (!res.ok) {
      setSwitching(false);
      return;
    }
    window.location.reload();
  }

  const initials = currentUserName
    ? currentUserName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 hover:bg-slate-800 px-2 py-1.5 rounded-md transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-primary text-slate-900 flex items-center justify-center font-semibold text-xs">
          {initials}
        </div>
        <span className="text-sm text-white">{currentUserName ?? "Select user"}</span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-200 z-50 py-1">
            {users.length === 0 ? (
              <div className="px-3 py-2 text-sm text-slate-400">Loading…</div>
            ) : (
              users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => switchTo(u.id)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 flex items-center justify-between ${
                    u.id === currentUserId ? "bg-emerald-50 text-emerald-900" : "text-slate-700"
                  }`}
                >
                  <span>{u.name}</span>
                  {u.role === "admin" && (
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                      ADMIN
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
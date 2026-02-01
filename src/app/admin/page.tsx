"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

interface UserData {
    id: string;
    firstName?: string;
    username?: string;
    totalCoins: number;
    currentCoins: number;
    level: number;
    lastUpdateTime: number;
}

export default function AdminPage() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);

        try {
            // Get initData from Telegram WebApp
            const initData = (window as any).Telegram?.WebApp?.initData;

            if (!initData) {
                // Determine if we are in a dev environment where we might want to mock, 
                // or just show error.
                if (process.env.NODE_ENV === 'development') {
                    // Optional: Mock initData for dev if needed, or just prompt user to open in TG
                }
                throw new Error("Please open this page inside Telegram");
            }

            const res = await fetch("/api/admin/users", {
                headers: {
                    "X-Telegram-Init-Data": initData
                }
            });

            if (!res.ok) {
                const data = await res.json();
                if (data.yourId) {
                    throw new Error(`${data.error} (Your ID: ${data.yourId})`);
                }
                throw new Error(data.error || "Failed to fetch");
            }

            const data = await res.json();
            setUsers(data.users);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Wait for TG script
        const timer = setTimeout(() => {
            fetchUsers();
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white p-4 font-mono">
            <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />

            <header className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                <h1 className="text-2xl font-bold text-yellow-500">ADMIN DASHBOARD</h1>
                <button
                    onClick={fetchUsers}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm"
                >
                    REFRESH
                </button>
            </header>

            {loading && <div className="text-center py-10 animate-pulse">Loading secure data...</div>}

            {error && (
                <div className="bg-red-900/30 border border-red-500 p-4 rounded mb-6 text-red-200">
                    <h3 className="font-bold">ACCESS DENIED / ERROR</h3>
                    <p>{error}</p>
                    <p className="text-xs mt-2 opacity-50">Ensure your Telegram ID is added to ADMIN_TELEGRAM_IDS in .env</p>
                </div>
            )}

            {!loading && !error && (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-gray-500 text-xs uppercase border-b border-gray-800">
                                <th className="p-3">ID / User</th>
                                <th className="p-3 text-right">Balance (PTS)</th>
                                <th className="p-3 text-center">Level</th>
                                <th className="p-3 text-right">Last Active</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-gray-900 hover:bg-gray-900/50 transition-colors">
                                    <td className="p-3">
                                        <div className="font-bold text-blue-400">
                                            {user.username ? `@${user.username}` : user.id}
                                        </div>
                                        <div className="text-xs text-gray-600">{user.id}</div>
                                    </td>
                                    <td className="p-3 text-right font-mono text-green-400">
                                        {(user.totalCoins || 0).toLocaleString()}
                                    </td>
                                    <td className="p-3 text-center">
                                        <span className="bg-gray-800 px-2 py-1 rounded text-xs">
                                            Lvl {user.level}
                                        </span>
                                    </td>
                                    <td className="p-3 text-right text-xs text-gray-500">
                                        {new Date(user.lastUpdateTime).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

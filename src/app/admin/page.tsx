"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

interface UserData {
    id: string;
    username?: string;
    totalCoins: number;
    level: number;
    lastUpdateTime: number;
}

interface Withdrawal {
    id: string;
    userId: string;
    username: string;
    walletAddress: string;
    amount: number;
    status: "pending" | "paid" | "rejected";
    createdAt: number;
}

export default function AdminPage() {
    const [users, setUsers] = useState<UserData[]>([]);
    const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const initData = (window as any).Telegram?.WebApp?.initData;
            if (!initData) {
                if (process.env.NODE_ENV === 'development') { }
                else throw new Error("Please open this page inside Telegram");
            }

            const headers = { "X-Telegram-Init-Data": initData || "" };

            // Fetch users only if in dev mode without initData? No, let's try to fetch both if valid
            // If checking dev mode strictly:
            // if (process.env.NODE_ENV === 'development' && !initData) return;

            const [usersRes, withdrawalsRes] = await Promise.all([
                fetch("/api/admin/users", { headers }),
                fetch("/api/admin/withdrawals", { headers })
            ]);

            if (!usersRes.ok) {
                const data = await usersRes.json();
                if (data.yourId) throw new Error(`${data.error} (Your ID: ${data.yourId})`);
                throw new Error(data.error || "Failed to fetch users");
            }

            // Withdrawals might fail if route not ready, handle gracefully?
            // Assuming both routes exist now.

            const usersData = await usersRes.json();
            const withdrawalsData = await withdrawalsRes.json();

            setUsers(usersData.users || []);
            setWithdrawals(withdrawalsData.withdrawals || []);

        } catch (err: any) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id: string) => {
        if (!confirm("Confirm payment sent?")) return;
        try {
            const initData = (window as any).Telegram?.WebApp?.initData;
            const headers = { "X-Telegram-Init-Data": initData || "" };

            await fetch("/api/admin/withdrawals/approve", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ initData, withdrawalId: id })
            });
            fetchData(); // Refresh
        } catch (e) {
            alert("Error approving");
        }
    };

    useEffect(() => {
        const timer = setTimeout(fetchData, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white p-4 font-mono">
            <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />

            <header className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                <h1 className="text-2xl font-bold text-yellow-500">ADMIN CONSOLE</h1>
                <button onClick={fetchData} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded text-sm">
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
                <div className="space-y-12">
                    {/* Withdrawals Section */}
                    <section>
                        <h2 className="text-xl font-bold mb-4 text-green-400">PENDING WITHDRAWALS ({withdrawals.filter(w => w.status === 'pending').length})</h2>
                        <div className="overflow-x-auto bg-gray-900/30 rounded border border-gray-800">
                            <table className="w-full text-left">
                                <thead className="text-gray-500 text-xs uppercase border-b border-gray-800">
                                    <tr>
                                        <th className="p-3">User</th>
                                        <th className="p-3">Wallet</th>
                                        <th className="p-3 text-right">Amount (PTS)</th>
                                        <th className="p-3 text-center">Status</th>
                                        <th className="p-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {withdrawals.map((w) => (
                                        <tr key={w.id} className="border-b border-gray-800/50 hover:bg-gray-800/50">
                                            <td className="p-3">
                                                <div className="font-bold">@{w.username || "Unknown"}</div>
                                                <div className="text-xs opacity-50">{w.userId}</div>
                                            </td>
                                            <td className="p-3 font-mono text-xs text-blue-300">
                                                {w.walletAddress}
                                            </td>
                                            <td className="p-3 text-right font-bold text-yellow-500">
                                                {w.amount.toLocaleString()}
                                            </td>
                                            <td className="p-3 text-center">
                                                <span className={`px-2 py-1 rounded text-xs uppercase font-bold ${w.status === 'pending' ? 'bg-yellow-900/50 text-yellow-500' :
                                                        w.status === 'paid' ? 'bg-green-900/50 text-green-500' : 'bg-red-900/50 text-red-500'
                                                    }`}>
                                                    {w.status}
                                                </span>
                                            </td>
                                            <td className="p-3 text-right">
                                                {w.status === 'pending' && (
                                                    <button
                                                        onClick={() => handleApprove(w.id)}
                                                        className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded text-xs font-bold"
                                                    >
                                                        PAY
                                                    </button>
                                                )}
                                                {w.status === 'paid' && <span className="text-green-500 md:text-xl">✓</span>}
                                            </td>
                                        </tr>
                                    ))}
                                    {withdrawals.length === 0 && (
                                        <tr><td colSpan={5} className="p-6 text-center text-gray-500">No withdrawal requests found.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Users Section */}
                    <section>
                        <h2 className="text-xl font-bold mb-4 text-blue-400">USER DATABASE ({users.length})</h2>
                        <div className="overflow-x-auto bg-gray-900/30 rounded border border-gray-800">
                            <table className="w-full text-left">
                                <thead className="text-gray-500 text-xs uppercase border-b border-gray-800">
                                    <tr>
                                        <th className="p-3">ID / User</th>
                                        <th className="p-3 text-right">Balance</th>
                                        <th className="p-3 text-center">Level</th>
                                        <th className="p-3 text-right">Last Active</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id} className="border-b border-gray-800/50 hover:bg-gray-800/50">
                                            <td className="p-3">
                                                <div className="font-bold text-gray-300">{user.username ? `@${user.username}` : user.id}</div>
                                                <div className="text-xs text-gray-600">{user.id}</div>
                                            </td>
                                            <td className="p-3 text-right font-mono text-gray-400">
                                                {(user.totalCoins || 0).toLocaleString()}
                                            </td>
                                            <td className="p-3 text-center">
                                                <span className="bg-gray-800 px-2 py-1 rounded text-xs">Lvl {user.level}</span>
                                            </td>
                                            <td className="p-3 text-right text-xs text-gray-500">
                                                {new Date(user.lastUpdateTime).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}

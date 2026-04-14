"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronDown, ChevronUp } from "lucide-react";

interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

type SortKey = keyof Post;
type SortDirection = "asc" | "desc";

const tableHeader: SortKey[] = ["id", "userId", "title", "body"];

export default function TablePage() {
    const router = useRouter();
    const [data, setData] = useState<Post[]>([]);
    const [sortKey, setSortKey] = useState<SortKey>("id");
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                setIsLoading(true);
                setError(null);
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts",
                );
                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch: ${response.status} ${response.statusText}`,
                    );
                }
                const jsonData: Post[] = await response.json();
                setData(jsonData);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "An unexpected error occurred.",
                );
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    const sortedData = useMemo(() => {
        return [...data].sort((a, b) => {
            const valA = a[sortKey];
            const valB = b[sortKey];

            if (valA < valB) return sortDirection === "asc" ? -1 : 1;
            if (valA > valB) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [data, sortKey, sortDirection]);

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black p-10 min-h-screen">
            <button
                onClick={() => router.back()}
                className="cursor-pointer fixed top-4 left-4 pl-0 pr-2 py-1 rounded-md flex items-center justify-center bg-white/30 hover:bg-white/20 ease-in-out duration-300 transition-all text-white"
            >
                <ChevronLeft size={20} />
                Back
            </button>

            <div className="overflow-auto max-w-[95vw] relative pt-6 text-white">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-xl font-semibold">Table Component</p>

                    <div className="flex items-center gap-2">
                        <label htmlFor="sort-select">Sort by:</label>
                        <select
                            id="sort-select"
                            className="bg-zinc-800 border border-white/20 rounded p-1 focus:outline-none"
                            value={sortKey}
                            onChange={(e) =>
                                setSortKey(e.target.value as SortKey)
                            }
                        >
                            {tableHeader.map((header) => (
                                <option key={header} value={header}>
                                    {header}
                                </option>
                            ))}
                        </select>

                        <ChevronDown
                            size={24}
                            className={`cursor-pointer ${sortDirection === "desc" ? "text-slate-200" : "text-zinc-500"}`}
                            onClick={() => setSortDirection("desc")}
                        />
                        <ChevronUp
                            size={24}
                            className={`cursor-pointer ${sortDirection === "asc" ? "text-slate-200" : "text-zinc-500"}`}
                            onClick={() => setSortDirection("asc")}
                        />
                    </div>
                </div>

                {isLoading && (
                    <p className="text-center text-zinc-400 py-10">
                        Loading...
                    </p>
                )}

                {error && (
                    <p className="text-center text-red-400 py-10">{error}</p>
                )}

                {!isLoading && !error && (
                    <table className="border border-neutral-700 text-sm">
                        <thead className="bg-white/10">
                            <tr>
                                {tableHeader.map((header) => (
                                    <th
                                        key={header}
                                        className="px-3 py-2 text-left font-semibold border-b border-neutral-700 capitalize"
                                    >
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {sortedData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="odd:bg-white/5 even:bg-white/10 hover:bg-white/20 transition"
                                >
                                    {tableHeader.map((key) => (
                                        <td
                                            key={key}
                                            className="px-3 py-2 border-b border-neutral-800 wrap-break-word max-w-xs"
                                        >
                                            {item[key]}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

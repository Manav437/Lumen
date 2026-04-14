"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Search, Loader2 } from "lucide-react";

export default function SearchPage() {
    const router = useRouter();
    const [allData, setAllData] = useState([]);
    const [query, setQuery] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/todos",
                );
                const data = await response.json();
                setAllData(data);
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }, []);

    const filteredResults = useMemo(() => {
        if (!submittedQuery.trim()) return [];

        return allData.filter((item: any) =>
            item.title.toLowerCase().includes(submittedQuery.toLowerCase()),
        );
    }, [allData, submittedQuery]);

    const handleSearch = () => setSubmittedQuery(query);

    return (
        <div className="flex flex-col items-center p-10 bg-black min-h-screen text-white">
            <button
                onClick={() => router.back()}
                className="cursor-pointer fixed top-4 left-4 flex items-center gap-1 bg-white/20 hover:bg-white/10 p-1.5 pl-0 rounded-md"
            >
                <ChevronLeft size={20} /> Back
            </button>

            <div className="w-full max-w-xl mt-8">
                <div className="flex gap-2">
                    <input
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        placeholder="Search todos..."
                        className="flex-1 bg-white/10 p-2 rounded border border-neutral-800 focus:outline-none"
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-white/10 px-4 rounded hover:bg-white/20"
                    >
                        <Search size={20} />
                    </button>
                </div>

                <div className="mt-6 space-y-2">
                    {isLoading ? (
                        <Loader2 className="animate-spin mx-auto mt-10" />
                    ) : (
                        <>
                            {submittedQuery && filteredResults.length === 0 && (
                                <p className="text-center text-neutral-500">
                                    No results for "{submittedQuery}"
                                </p>
                            )}
                            {filteredResults.slice(0, 10).map((item: any) => (
                                <div
                                    key={item.id}
                                    className="bg-white/5 p-3 rounded border border-neutral-800"
                                >
                                    {item.title}
                                </div>
                            ))}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

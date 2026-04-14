"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, Loader2 } from "lucide-react";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

// const arr: number[] = [1, 2, 3, 4];

export default function InfiniteScrollPage() {
    const [data, setData] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const observerTarget = useRef<HTMLDivElement>(null);

    async function fetchData() {
        try {
            setIsLoading(true);

            const response = await fetch(
                `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
            );
            const jsonData: Post[] = await response.json();
            // setData(jsonData);
            if (jsonData.length === 0) {
                setHasMore(false);
            } else {
                setData((prev) => [...prev, ...jsonData]);
            }
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [page]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    setPage((prev) => prev + 1);
                }
            },
            { threshold: 1.0 },
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => observer.disconnect();
    }, [hasMore, isLoading]);

    return (
        <div className="flex flex-col items-center p-10 bg-black min-h-screen text-white">
            <Link
                href="/"
                className="cursor-pointer fixed top-4 left-4 flex items-center gap-1 bg-white/20 hover:bg-white/10 p-1.5 pl-0 rounded-md"
            >
                <ChevronLeft size={20} /> Back
            </Link>

            <div className="mt-10 flex flex-col items-start gap-6 max-w-2xl w-full">
                {/* Removed the 'isLoading' conditional wrapper from here
                           so the list stays visible while new items load at the bottom.
                        */}
                {data.map((item) => (
                    <div
                        key={`${item.id}-${item.title}`}
                        className="border-b border-white/10 pb-4 w-full"
                    >
                        <h3 className="text-blue-400 font-bold uppercase text-sm mb-1">
                            ID: {item.id}
                        </h3>
                        <p className="text-zinc-400 text-md leading-relaxed">
                            {item.body}
                        </p>
                    </div>
                ))}
            </div>

            <div
                ref={observerTarget}
                className="h-20 w-full flex justify-center items-center mt-4"
            >
                {isLoading && (
                    <div className="flex items-center gap-2 text-zinc-500">
                        <Loader2 className="animate-spin" size={20} />
                        <span>Loading more...</span>
                    </div>
                )}
                {!hasMore && data.length > 0 && (
                    <p className="text-zinc-500 text-sm italic">
                        You&apos;ve reached the end of the line.
                    </p>
                )}
            </div>
        </div>
    );
}

import Link from "next/link";
import {
    Search,
    TableProperties as TableIcon,
    Maximize2,
    MousePointerClick,
    Form,
} from "lucide-react";
import Image from "next/image";

export default function Home() {
    const components = [
        {
            name: "Search",
            href: "/search",
            icon: <Search size={18} />,
            desc: "Autocomplete with API integration",
        },
        {
            name: "Table",
            href: "/table",
            icon: <TableIcon size={18} />,
            desc: "Sorted and memoized data grid",
        },
        {
            name: "Modal",
            href: "/modal",
            icon: <Maximize2 size={18} />,
            desc: "Accessible portal-based dialogs",
        },
        {
            name: "Infinite Scroll",
            href: "/infinite-scroll",
            icon: <MousePointerClick size={18} />,
            desc: "Intersection Observer pagination",
        },
        {
            name: "Multi-Step Form",
            href: "/multi-step-form",
            icon: <Form size={18} />,
            desc: "Sequential state management with progress tracking",
        },
    ];

    return (
        <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 dark:bg-black font-sans p-6">
            <div className="w-full max-w-md">
                <header className="mb-10 pl-2">
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-zinc-500 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
                            <Image
                                src="/lumen-logo.png"
                                alt="Lumen logo"
                                width={48}
                                height={48}
                                className="cursor-grab relative rounded-lg"
                            />
                        </div>

                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-zinc-900 dark:text-white text-2xl font-bold tracking-tight">
                                    Lumen
                                </h1>
                                {/*<span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-widest border border-blue-500/20">
                                    v1.0
                                </span>*/}
                            </div>
                            <p className="text-zinc-500 text-sm font-medium leading-none mt-1">
                                High-performance UI patterns.
                            </p>
                        </div>
                    </div>
                </header>

                <nav>
                    <ul className="flex flex-col gap-3">
                        {components.map((comp) => (
                            <li key={comp.href}>
                                <Link
                                    href={comp.href}
                                    className="group flex items-start gap-4 p-4 rounded-[40px] [corner-shape:squircle] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-200"
                                >
                                    <div className="mt-1 text-zinc-400 group-hover:text-blue-500 transition-colors">
                                        {comp.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                            {comp.name}
                                        </span>
                                        <span className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">
                                            {comp.desc}
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <footer className="flex justify-between items-center mt-12 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400">
                        Built with Next.js & TypeScript
                    </p>

                    <Link
                        href="https://x.com/manav437"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:bg-white/20 p-1 rounded-md duration-300"
                    >
                        <svg
                            width="20"
                            height="20"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 256 256"
                        >
                            <rect width="256" height="256" fill="none" />
                            <polygon
                                points="48 40 96 40 208 216 160 216 48 40"
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="16"
                            />
                            <line
                                x1="113.88"
                                y1="143.53"
                                x2="48"
                                y2="216"
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="16"
                            />
                            <line
                                x1="208"
                                y1="40"
                                x2="142.12"
                                y2="112.47"
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="16"
                            />
                        </svg>
                    </Link>
                </footer>
            </div>
        </div>
    );
}

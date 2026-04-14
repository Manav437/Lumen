"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, X } from "lucide-react";
import ClientPortal from "@/components/client-portal";

export default function ModalPage() {
    const router = useRouter();
    const [showPortal, setShowPortal] = useState(false);

    const handleOpen = () => setShowPortal(true);
    const handleClose = () => setShowPortal(false);

    return (
        <div className="flex flex-col items-center p-10 bg-black min-h-screen text-white">
            <button
                onClick={() => router.back()}
                className="cursor-pointer fixed top-4 left-4 flex items-center gap-1 bg-white/20 hover:bg-white/10 p-1.5 pl-0 rounded-md"
            >
                <ChevronLeft size={20} /> Back
            </button>

            <div className="flex items-center justify-center w-full max-w-xl mt-8">
                <button
                    className="cursor-pointer bg-white/20 hover:bg-white/10 px-4 py-2 rounded-md"
                    onClick={handleOpen}
                >
                    Open Modal
                </button>
            </div>

            <ClientPortal
                targetId="modal-root"
                show={showPortal}
                onClose={handleClose}
            >
                <div className="bg-zinc-900 border border-white/10 rounded-xl p-8 w-full max-w-md shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-white">
                            Modal
                        </h2>
                        <button
                            onClick={handleClose}
                            className="cursor-pointer text-zinc-400 hover:text-white transition-colors"
                            aria-label="Close modal"
                        >
                            <X size={20} />
                        </button>
                    </div>
                    <p className="text-zinc-400 text-sm">
                        This content is rendered into{" "}
                        <code className="text-zinc-200 bg-white/10 px-1 py-0.5 rounded text-xs">
                            #modal-root
                        </code>{" "}
                        via a React portal, outside the component tree.
                    </p>
                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={handleClose}
                            className="cursor-pointer bg-white/20 hover:bg-white/10 px-4 py-2 rounded-md text-sm transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </ClientPortal>
        </div>
    );
}

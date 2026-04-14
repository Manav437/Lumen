import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

type ClientPortalProps = {
    children: React.ReactNode;
    targetId: string;
    show?: boolean;
    onClose?: () => void;
};

export default function ClientPortal({
    children,
    targetId,
    show,
    onClose,
}: ClientPortalProps) {
    const [portalEl, setPortalEl] = useState<Element | null>(null);

    useEffect(() => {
        setPortalEl(document.getElementById(targetId));
    }, [targetId]);

    useEffect(() => {
        if (!show || !onClose) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [show, onClose]);

    if (!show || !portalEl) return null;

    return createPortal(
        <>
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40"
                onClick={onClose}
                aria-hidden="true"
            />
            <div
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
                <div className="pointer-events-auto">{children}</div>
            </div>
        </>,
        portalEl,
    );
}

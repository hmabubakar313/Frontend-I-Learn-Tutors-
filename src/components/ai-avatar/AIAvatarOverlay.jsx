import React, { Suspense, lazy, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Loaded only when the overlay opens so /video-complete does not pull Simli/TF.js/etc. on first paint. */
const RealtimeAiTutorApp = lazy(() =>
  import('./RealtimeAiTutorApp').then((mod) => ({ default: mod.RealtimeAiTutorApp })),
);

export const AIAvatarOverlay = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="relative flex w-full max-w-6xl justify-center">
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
                    onClick={onClose}
                >
                    <X className="w-8 h-8" />
                </Button>
                <Suspense
                    fallback={
                        <div className="flex h-[min(85vh,900px)] w-full max-w-6xl items-center justify-center rounded-xl bg-white text-gray-700 shadow-xl">
                            <p className="text-sm">Loading AI tutor…</p>
                        </div>
                    }
                >
                    <RealtimeAiTutorApp />
                </Suspense>
            </div>
        </div>
    );
};

import React, { useEffect } from 'react';
import { AvatarVideoCall } from './AvatarVideoCall';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
            <div className="relative w-full max-w-6xl">
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-12 right-0 text-white hover:bg-white/20 rounded-full"
                    onClick={onClose}
                >
                    <X className="w-8 h-8" />
                </Button>
                <AvatarVideoCall />
            </div>
        </div>
    );
};

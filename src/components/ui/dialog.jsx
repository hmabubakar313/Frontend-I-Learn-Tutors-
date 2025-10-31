import { cva } from "class-variance-authority";
import * as React from "react";
import { cn } from "../../lib/utils"; // make sure you have a utils file for cn()

// Dialog Root Component
const Dialog = ({ open, onOpenChange, children }) => {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center",
        open
          ? "visible opacity-100"
          : "invisible opacity-0 pointer-events-none",
      )}
      onClick={onOpenChange}
    >
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        aria-hidden="true"
      />
      <div
        className="relative bg-white rounded-xl shadow-xl p-6 max-w-lg w-full z-50 transition-transform transform duration-300"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {children}
      </div>
    </div>
  );
};

// Dialog Content Wrapper
const DialogContent = ({ className, children }) => {
  return <div className={cn("space-y-4", className)}>{children}</div>;
};

// Dialog Header (for title and description)
const DialogHeader = ({ className, children }) => {
  return <div className={cn("space-y-1", className)}>{children}</div>;
};

// Dialog Title
const DialogTitle = ({ className, children }) => {
  return (
    <h2
      className={cn(
        "text-xl font-semibold leading-none tracking-tight text-gray-800",
        className,
      )}
    >
      {children}
    </h2>
  );
};

// Dialog Description
const DialogDescription = ({ className, children }) => {
  return <p className={cn("text-sm text-gray-500", className)}>{children}</p>;
};

// Exporting Components
export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription };

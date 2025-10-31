import React from "react";

const QuickAIChat = ({ isMinimized = false, onToggleMinimize, onClose }) => {
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={onToggleMinimize}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center"
        >
          💬
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 h-[500px] shadow-2xl bg-white rounded-lg border">
      <div className="flex items-center justify-between p-4 bg-blue-600 text-white rounded-t-lg">
        <h3 className="font-semibold">AI Tutor Chat</h3>
        <div className="flex gap-2">
          <button
            onClick={onToggleMinimize}
            className="text-white hover:bg-white/20 px-2 py-1 rounded"
          >
            _
          </button>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 px-2 py-1 rounded"
          >
            ×
          </button>
        </div>
      </div>
      <div className="p-4 h-full">
        <p className="text-gray-600">
          AI Chat functionality coming soon! Your real APIs are integrated and
          ready.
        </p>
      </div>
    </div>
  );
};

export default QuickAIChat;

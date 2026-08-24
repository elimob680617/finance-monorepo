import React from "react";

const AIBar: React.FC = () => {
  return (
    <aside className="hidden w-[330px] shrink-0 2xl:block">
      <div className="fi-card sticky top-[140px] p-4">
        <div className="flex items-center gap-2 text-[14px] font-[800]">
          AI Copilot
        </div>
      </div>
    </aside>
  );
};

export default AIBar;

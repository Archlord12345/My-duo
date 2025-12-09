
import React from "react";

type SkillTreeNodeProps = {
  status: "completed" | "in_progress" | "locked";
  title: string;
  icon: string;
};

export const SkillTreeNode: React.FC<SkillTreeNodeProps> = ({ status, title, icon }) => {
  const isCompleted = status === "completed";
  const isInProgress = status === "in_progress";
  const isLocked = status === "locked";

  const getBackgroundColor = () => {
    if (isCompleted) return "bg-primary/20 border-4 border-primary";
    if (isInProgress) return "bg-primary animate-pulse";
    return "bg-zinc-200 dark:bg-zinc-800";
  };

  const getIconColor = () => {
    if (isCompleted) return "text-primary";
    if (isInProgress) return "text-background-dark";
    return "text-zinc-400 dark:text-zinc-500";
  };

  const getTextColor = () => {
    if (isLocked) return "text-zinc-400 dark:text-zinc-500";
    return "text-zinc-900 dark:text-white";
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-center relative">
        <div
          className={`flex size-20 items-center justify-center rounded-full ${getBackgroundColor()}`}
        >
          <span className={`material-symbols-outlined text-4xl ${getIconColor()}`}>
            {icon}
          </span>
        </div>
      </div>
      <p className={`mt-2 text-lg font-bold ${getTextColor()}`}>{title}</p>
    </div>
  );
};

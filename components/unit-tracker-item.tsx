
import React from "react";

type UnitTrackerItemProps = {
  status: "completed" | "in_progress" | "locked";
  title: string;
  description: string;
};

export const UnitTrackerItem: React.FC<UnitTrackerItemProps> = ({ status, title, description }) => {
  const isCompleted = status === "completed";
  const isInProgress = status === "in_progress";

  const getIcon = () => {
    if (isCompleted) return "check_circle";
    if (isInProgress) return "donut_large";
    return "lock";
  };

  const getIconColor = () => {
      if (isCompleted || isInProgress) return "text-primary";
      return "text-slate-400 dark:text-slate-600";
  }

    const getTextColor = () => {
      if (status === "locked") return "text-slate-500 dark:text-slate-500";
      return "text-slate-900 dark:text-white";
    }

  return (
    <div className="grid grid-cols-[40px_1fr] gap-x-2">
      <div className="flex flex-col items-center gap-1 pt-3">
        <span className={`material-symbols-outlined ${getIconColor()}`} style={{ fontVariationSettings: "'FILL' 1", fontSize: "28px" }}>
          {getIcon()}
        </span>
        <div className="w-[2px] bg-slate-200 dark:bg-slate-800 h-2 grow"></div>
      </div>
      <div className="flex flex-1 flex-col py-3">
        <p className={`text-base font-medium leading-normal ${getTextColor()}`}>{title}</p>
        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

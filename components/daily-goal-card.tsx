
type Props = {
  currentXp: number;
  goalXp: number;
};

export const DailyGoalCard = ({ currentXp, goalXp }: Props) => {
  const percentage = (currentXp / goalXp) * 100;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
      <div className="flex flex-col gap-3">
        <div className="flex gap-6 justify-between">
          <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">
            Ton objectif quotidien
          </p>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">
            {currentXp} / {goalXp} XP
          </p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-2 rounded-full bg-primary"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-primary text-slate-900 dark:text-background-dark text-base font-bold leading-normal tracking-[0.015em] shadow-[0_4px_14px_0_rgba(19,236,91,0.3)] hover:shadow-[0_6px_20px_0_rgba(19,236,91,0.25)] transition-shadow">
        <span className="truncate">Continuer la leçon</span>
      </button>
    </div>
  );
};

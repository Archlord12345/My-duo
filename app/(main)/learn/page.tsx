
import { DailyGoalCard } from "@/components/daily-goal-card";
import { UnitTrackerItem } from "@/components/unit-tracker-item";
import { unitTracker } from "@/constants";

const LearnPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <div className="flex-grow pb-24">
        <div className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 p-4 pb-2 justify-between backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Python
            </h2>
            <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">
              expand_more
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span
                className="material-symbols-outlined text-orange-500"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_fire_department
              </span>
              <p className="text-slate-900 dark:text-white text-base font-bold leading-normal tracking-[0.015em]">
                15
              </p>
            </div>
            <div className="flex items-center gap-1">
              <span
                className="material-symbols-outlined text-cyan-400"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                diamond
              </span>
              <p className="text-slate-900 dark:text-white text-base font-bold leading-normal tracking-[0.015em]">
                500
              </p>
            </div>
          </div>
        </div>
        <div className="p-4">
          <DailyGoalCard currentXp={150} goalXp={200} />
        </div>
        <h2 className="text-slate-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
          Ton parcours
        </h2>
        {unitTracker.map((unit) => (
          <UnitTrackerItem key={unit.title} {...unit} />
        ))}
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-10 border-t border-slate-200 dark:border-slate-800 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="flex h-20 items-center justify-around px-4">
          <div className="flex flex-col items-center gap-1 text-center text-primary">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              school
            </span>
            <span className="text-xs font-bold">Leçons</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center text-slate-500 dark:text-slate-400">
            <span className="material-symbols-outlined">emoji_events</span>
            <span className="text-xs font-medium">Défis</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center text-slate-500 dark:text-slate-400">
            <span className="material-symbols-outlined">person</span>
            <span className="text-xs font-medium">Profil</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;

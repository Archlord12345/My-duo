
import {
  userProfile,
  stats,
  achievements,
} from "@/constants";
import { ProfileHeader } from "@/components/profile-header";
import { StatCard } from "@/components/stat-card";
import { AchievementBadge } from "@/components/achievement-badge";
import { StreakCalendar } from "@/components/streak-calendar";

const ProfilePage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-background-light dark:bg-background-dark">
        <div className="w-12"></div>
        <h2 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Profil
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-transparent text-zinc-900 dark:text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
            <span className="material-symbols-outlined text-2xl">
              settings
            </span>
          </button>
        </div>
      </div>
      <div className="flex p-4 @container">
        <ProfileHeader {...userProfile} />
      </div>
      <div className="flex flex-wrap gap-4 p-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
      <div className="px-4 pb-3 pt-5 flex justify-between items-center">
        <h2 className="text-zinc-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">
          Réalisations
        </h2>
        <button className="text-primary text-base font-medium">
          Tout voir
        </button>
      </div>
      <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden pl-4 pr-4">
        <div className="flex items-start pb-4 gap-6">
          {achievements.map((achievement) => (
            <AchievementBadge key={achievement.title} {...achievement} />
          ))}
        </div>
      </div>
      <h2 className="text-zinc-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
        Historique des séries
      </h2>
      <div className="px-4">
        <StreakCalendar />
      </div>
      <div className="h-10"></div>
    </div>
  );
};

export default ProfilePage;

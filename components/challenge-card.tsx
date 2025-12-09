
type Props = {
  icon: string;
  title: string;
  description: string;
  iconColor: string;
};

export const ChallengeCard = ({ icon, title, description, iconColor }: Props) => {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-slate-100 dark:bg-[#1c271f] px-4 py-3 min-h-[72px]">
      <div
        className={`flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-12`}
        style={{ color: iconColor }}
      >
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      <div className="flex-1 flex flex-col justify-center">
        <p className="text-slate-900 dark:text-white text-base font-medium leading-normal line-clamp-1">
          {title}
        </p>
        <p className="text-slate-600 dark:text-[#9db9a6] text-sm font-normal leading-normal line-clamp-2">
          {description}
        </p>
      </div>
      <div className="shrink-0">
        <button className="text-primary font-bold text-base leading-normal">
          Essayer
        </button>
      </div>
    </div>
  );
};

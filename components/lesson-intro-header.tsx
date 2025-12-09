
type Props = {
  icon: string;
  title: string;
};

export const LessonIntroHeader = ({ icon, title }: Props) => {
  return (
    <div className="flex flex-col items-start gap-4 mb-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/20 text-primary">
        <span className="material-symbols-outlined text-4xl">{icon}</span>
      </div>
      <h1 className="text-gray-900 dark:text-white text-3xl font-bold tracking-tight">
        {title}
      </h1>
    </div>
  );
};

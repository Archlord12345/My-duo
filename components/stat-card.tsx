
type Props = {
  label: string;
  value: string;
};

export const StatCard = ({ label, value }: Props) => {
  return (
    <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50">
      <p className="text-zinc-600 dark:text-zinc-400 text-base font-medium leading-normal">
        {label}
      </p>
      <p className="text-zinc-900 dark:text-white tracking-light text-2xl font-bold leading-tight">
        {value}
      </p>
    </div>
  );
};

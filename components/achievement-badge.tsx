
import Image from "next/image";

type Props = {
  iconSrc: string;
  title: string;
  date: string;
  locked?: boolean;
};

export const AchievementBadge = ({
  iconSrc,
  title,
  date,
  locked = false,
}: Props) => {
  return (
    <div
      className={`flex h-full w-24 flex-col gap-3 text-center ${
        locked ? "opacity-40" : ""
      }`}
    >
      <div
        className={`bg-center bg-no-repeat aspect-square bg-cover rounded-full flex flex-col self-center w-full p-4 ${
          locked
            ? "bg-zinc-200 dark:bg-zinc-800"
            : "bg-primary/20"
        }`}
      >
        <Image
          alt={`${title} icon`}
          className="w-full h-full invert dark:invert-0"
          src={iconSrc}
          width={64}
          height={64}
        />
      </div>
      <div>
        <p className="text-zinc-900 dark:text-white text-base font-medium leading-normal">
          {title}
        </p>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm font-normal leading-normal">
          {locked ? "Verrouillé" : date}
        </p>
      </div>
    </div>
  );
};

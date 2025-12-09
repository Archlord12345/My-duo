
import Image from "next/image";

type Props = {
  avatarSrc: string;
  username: string;
  joinDate: string;
};

export const ProfileHeader = ({ avatarSrc, username, joinDate }: Props) => {
  return (
    <div className="flex w-full flex-col gap-4 items-center">
      <div className="flex gap-4 flex-col items-center">
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-4 border-primary/50"
          style={{ backgroundImage: `url("${avatarSrc}")` }}
        ></div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-zinc-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">
            {username}
          </p>
          <p className="text-zinc-500 dark:text-zinc-400 text-base font-normal leading-normal text-center">
            {joinDate}
          </p>
        </div>
      </div>
    </div>
  );
};


import Image from "next/image";

type Props = {
  rank: number;
  avatarSrc: string;
  username: string;
  points: number;
  isCurrentUser?: boolean;
};

export const LeaderboardItem = ({
  rank,
  avatarSrc,
  username,
  points,
  isCurrentUser = false,
}: Props) => {
  const textColor = isCurrentUser
    ? "text-primary font-bold"
    : "text-slate-600 dark:text-[#9db9a6]";

  return (
    <div className={`flex items-center gap-3 ${textColor}`}>
      <span className="font-bold w-4 text-center">{rank}</span>
      <Image
        className={`h-8 w-8 rounded-full object-cover ${
          isCurrentUser ? "ring-2 ring-primary" : ""
        }`}
        alt={`${username}'s avatar`}
        src={avatarSrc}
        width={32}
        height={32}
      />
      <span className="flex-1">{username}</span>
      <span>{points} pts</span>
    </div>
  );
};

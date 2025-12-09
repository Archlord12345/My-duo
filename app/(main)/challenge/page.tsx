
import { challenges, leaderboard } from "@/constants";
import { ChallengeCard } from "@/components/challenge-card";
import { LeaderboardItem } from "@/components/leaderboard-item";
import Image from "next/image";

const ChallengePage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Défis
        </h1>
        <button className="relative flex items-center justify-center">
          <Image
            alt="User's profile picture"
            className="h-10 w-10 rounded-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBVtlUbNKROwu--wRnaXES1E9nA9K43CXEzLKv_8MXrWgf00BOtQv0i1HMGsJDi7lSvaKeo0OAPgboKa3P8VtUYZ5OsqK1--mTKyL8lcO8-Ywbk92wdBCTtjA146KVJDSLCUoI47TGF2-1kNQezVvTwap7VZHXaeCBM4w0vxKpDR5Drve05NkMXOXV5rbbh-mzvL3TkIPsKl6kKRJt4ZBDqNWdptpAYXuB6xY0rIhwLNBO2hsIiNcFR-92W4LiDicbMSs2mMIh6Lw"
            width={40}
            height={40}
          />
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white ring-2 ring-background-light dark:ring-background-dark">
            5
          </span>
        </button>
      </div>
      <main className="flex-1 px-4 py-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-stretch justify-start rounded-xl shadow-[0_0_4px_rgba(0,0,0,0.1)] bg-slate-100 dark:bg-[#1c271f]">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-t-xl"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiqltmEh8AwugScQHLZBCrN3cPED4fofPz7bDaN-j66Q4QfeXBf3UA14XHAVYQeMRebYb1E6exAljSJPgBlncLdDwpGTqrj1Vf7N0C63Mvp6ske6QacijopKQ5rpsOnL26hzk3pcllWVipUW1KC3ySdMVuwMaHnxRTt7s1Ymf7J-Orff0iSSxmobavXRCFSvUsA0PUMzLMVyHUBegpP2U05RzeffohuVleS1qou_ay3c_66ie0CVPcVROTCkHJUQrvB3UCbRtDU-Y")',
              }}
            ></div>
            <div className="flex w-full grow flex-col items-stretch justify-center gap-2 p-4">
              <p className="text-primary text-sm font-medium uppercase tracking-wider">
                +50 XP
              </p>
              <p className="text-slate-900 dark:text-white text-xl font-bold leading-tight">
                Défi Quotidien
              </p>
              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col">
                  <p className="text-slate-600 dark:text-[#9db9a6] text-base font-normal">
                    Méthodes de tableau JavaScript
                  </p>
                  <p className="text-slate-500 dark:text-[#9db9a6] text-base font-normal">
                    Se termine dans 12h 30m
                  </p>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-slate-900 dark:text-[#111813] text-base font-bold leading-normal shadow-lg shadow-primary/20">
                  <span className="truncate">Commencer</span>
                </button>
              </div>
            </div>
          </div>
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.title} {...challenge} />
          ))}
          <div className="flex flex-col items-stretch justify-start rounded-xl bg-slate-100 dark:bg-[#1c271f] p-4 gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-purple-500 dark:text-purple-400 text-2xl">
                leaderboard
              </span>
              <p className="text-slate-900 dark:text-white text-lg font-bold leading-tight">
                Classement Hebdomadaire
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {leaderboard.map((item) => (
                <LeaderboardItem key={item.rank} {...item} />
              ))}
            </div>
            <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-primary text-base font-bold leading-normal">
              <span className="truncate">Voir votre classement</span>
            </button>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-10 mt-6 grid grid-cols-4 items-center border-t border-slate-200 bg-background-light/80 p-2 backdrop-blur-sm dark:border-slate-800 dark:bg-background-dark/80">
        <a
          className="flex flex-col items-center justify-center gap-1 rounded-lg py-1 text-slate-500 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">school</span>
          <span className="text-xs font-medium">Apprendre</span>
        </a>
        <a
          className="flex flex-col items-center justify-center gap-1 rounded-lg py-1 text-primary"
          href="#"
        >
          <span className="material-symbols-outlined">emoji_events</span>
          <span className="text-xs font-bold">Défis</span>
        </a>
        <a
          className="flex flex-col items-center justify-center gap-1 rounded-lg py-1 text-slate-500 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="text-xs font-medium">Profil</span>
        </a>
        <a
          className="flex flex-col items-center justify-center gap-1 rounded-lg py-1 text-slate-500 dark:text-slate-400"
          href="#"
        >
          <span className="material-symbols-outlined">storefront</span>
          <span className="text-xs font-medium">Boutique</span>
        </a>
      </div>
    </div>
  );
};

export default ChallengePage;

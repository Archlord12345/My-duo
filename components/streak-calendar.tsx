
export const StreakCalendar = () => {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4">
      <div className="flex items-center justify-between pb-4">
        <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <span className="material-symbols-outlined text-zinc-500 dark:text-zinc-400">
            chevron_left
          </span>
        </button>
        <p className="font-semibold text-zinc-900 dark:text-white">
          Février 2024
        </p>
        <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <span className="material-symbols-outlined text-zinc-500 dark:text-zinc-400">
            chevron_right
          </span>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center">
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Di
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Lu
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Ma
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Me
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Je
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Ve
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
          Sa
        </div>
        <div className="text-zinc-400 dark:text-zinc-600">28</div>
        <div className="text-zinc-400 dark:text-zinc-600">29</div>
        <div className="text-zinc-400 dark:text-zinc-600">30</div>
        <div className="text-zinc-400 dark:text-zinc-600">31</div>
        <div className="text-zinc-900 dark:text-white">1</div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">2</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">3</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">4</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">5</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">6</span>
        </div>
        <div className="text-zinc-900 dark:text-white">7</div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">8</span>
        </div>
        <div className="text-zinc-900 dark:text-white">9</div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">10</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">11</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">12</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">13</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">14</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/30">
          <span className="font-semibold text-primary">15</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-zinc-900">
          <span className="font-bold">16</span>
        </div>
        <div className="text-zinc-900 dark:text-white">17</div>
        <div className="text-zinc-900 dark:text-white">18</div>
        <div className="text-zinc-900 dark:text-white">19</div>
        <div className="text-zinc-900 dark:text-white">20</div>
        <div className="text-zinc-900 dark:text-white">21</div>
        <div className="text-zinc-900 dark:text-white">22</div>
        <div className="text-zinc-900 dark:text-white">23</div>
        <div className="text-zinc-900 dark:text-white">24</div>
      </div>
    </div>
  );
};

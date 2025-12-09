
import Image from "next/image";

type Props = {
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
  modules: number;
  backgroundColor: string;
};

export const CourseCard = ({
  title,
  description,
  iconSrc,
  iconAlt,
  modules,
  backgroundColor,
}: Props) => {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-1 flex-col gap-1">
          <p className="text-lg font-bold text-black dark:text-white">{title}</p>
          <p className="text-sm font-normal text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
        <div
          className="flex size-14 items-center justify-center rounded-xl text-white"
          style={{ backgroundColor }}
        >
          <Image src={iconSrc} alt={iconAlt} width={32} height={32} />
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <span className="material-symbols-outlined text-base">description</span>
        <span>Aperçu</span>
        <span className="mx-1">•</span>
        <span className="material-symbols-outlined text-base">view_module</span>
        <span>{modules} Modules</span>
      </div>
      <button className="flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-11 px-4 bg-primary text-black text-base font-bold leading-normal transition-colors hover:bg-primary/90">
        <span className="material-symbols-outlined">account_tree</span>
        <span className="truncate">Arbre de compétences</span>
      </button>
    </div>
  );
};

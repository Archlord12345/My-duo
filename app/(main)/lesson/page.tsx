
import { LessonIntroHeader } from "@/components/lesson-intro-header";
import { CodeBlock } from "@/components/code-block";
import { lessonIntro } from "@/constants";

const LessonPage = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm px-4 pt-4">
        <div className="flex items-center gap-4">
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10">
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex-grow">
            <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-2">
              <div
                className="h-2 rounded-full bg-primary"
                style={{ width: "20%" }}
              ></div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow px-4 pt-6 pb-28">
        <LessonIntroHeader
          icon={lessonIntro.icon}
          title={lessonIntro.title}
        />
        <div className="mb-6 rounded-xl bg-white/50 dark:bg-white/5 p-5">
          <p className="text-base leading-relaxed mb-4">
            {lessonIntro.description}
          </p>
          <div
            className="w-full aspect-[4/3] rounded-lg bg-center bg-no-repeat bg-cover"
            style={{ backgroundImage: `url("${lessonIntro.imageSrc}")` }}
          ></div>
        </div>
        <div className="mb-6">
          <p className="text-base leading-relaxed mb-4 px-1">
            Voici comment déclarer une variable en Python. Nous créons une
            variable nommée `salutation` et y stockons le texte &quot;Bonjour,
            Codeur !&quot;.
          </p>
          <CodeBlock code={lessonIntro.codeBlock} />
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 z-10 w-full border-t border-gray-200 bg-background-light/80 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-background-dark/80">
        <button className="w-full rounded-xl bg-primary py-4 text-center font-bold text-gray-900 transition-transform active:scale-[0.98]">
          Pratiquons !
        </button>
      </footer>
    </div>
  );
};

export default LessonPage;

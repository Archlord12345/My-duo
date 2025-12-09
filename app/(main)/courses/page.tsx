
import { CourseCard } from "@/components/course-card";
import { courses } from "@/constants";

const CoursesPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 w-full items-center justify-center border-b border-white/10 bg-background-light/80 px-4 backdrop-blur-sm dark:bg-background-dark/80">
        <h1 className="text-xl font-bold text-black dark:text-white">Cours</h1>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4">
        {courses.map((course) => (
          <CourseCard key={course.title} {...course} />
        ))}
      </main>
    </div>
  );
};

export default CoursesPage;

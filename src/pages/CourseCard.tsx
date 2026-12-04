type CourseCardProps = {
  className: string;
  markup: string;
};

export function CourseCard({ className, markup }: CourseCardProps) {
  return <article className={className} dangerouslySetInnerHTML={{ __html: markup }} />;
}

import { SectionHeading } from '@/components/section-heading';
import { educationData } from '@/lib/data';

export const Education = () => {
  return (
    <section
      id="education"
      className="my-10 w-full max-w-screen-md scroll-mt-28 md:mb-20"
    >
      <SectionHeading heading="Education" />
      <ul className="space-y-5">
        {educationData.map(({ degree, school, period }) => (
          <li
            key={degree}
            className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div>
              <h3 className="font-medium">{degree}</h3>
              <p className="text-muted-foreground text-sm">{school}</p>
            </div>
            <span className="shrink-0 text-sm">{period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

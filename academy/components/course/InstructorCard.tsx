import Image from "next/image";
import type { Instructor } from "@/data/instructors";
import { LinkedinIcon } from "@/components/icons/SocialIcons";

export default function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-white/14">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={instructor.image}
          alt={`Portrait of ${instructor.name}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-5 py-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-base font-semibold text-ink">{instructor.name}</h3>
            <p className="text-sm text-violet">{instructor.role}</p>
          </div>
          <a
            href={instructor.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${instructor.name} on LinkedIn`}
            className="mt-1 shrink-0 text-faint transition-colors hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet rounded"
          >
            <LinkedinIcon className="size-4" aria-hidden="true" />
          </a>
        </div>
        <p className="text-xs text-faint">{instructor.yearsExperience}+ Years Experience</p>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{instructor.bio}</p>
      </div>
    </div>
  );
}

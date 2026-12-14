import Image from "next/image";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import type { TeamMember } from "@/data/team";
import { unsplash } from "@/lib/images";

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <div className="group flex h-full flex-col items-center gap-4 rounded-[20px] border border-white/8 bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/14 sm:p-6">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-white/10 sm:size-24">
        <Image
          src={unsplash(member.image, 300)}
          alt={member.name}
          fill
          sizes="96px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div>
        <h3 className="font-heading text-sm font-semibold text-ink sm:text-base">{member.name}</h3>
        <p className="text-xs text-muted sm:text-sm">{member.role}</p>
      </div>
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} on LinkedIn`}
        className="flex size-8 items-center justify-center rounded-full border border-white/8 text-muted transition-colors hover:border-white/20 hover:text-violet"
      >
        <LinkedInIcon className="size-3.5" />
      </a>
    </div>
  );
}

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <>
      {/* Mobile: horizontal scroll-snap row with a deliberate peek of the next card */}
      <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-6 px-6 pb-2 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden">
        {members.map((member) => (
          <div key={member.name} className="w-[72%] shrink-0 snap-start first:ml-0 last:mr-6">
            <TeamCard member={member} />
          </div>
        ))}
      </div>

      {/* sm and up: real grid */}
      <StaggerGroup className="hidden sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {members.map((member) => (
          <StaggerItem key={member.name}>
            <TeamCard member={member} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </>
  );
}

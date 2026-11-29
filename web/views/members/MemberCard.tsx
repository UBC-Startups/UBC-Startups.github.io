import { Card, Heading, Text } from "@/components/ui";
import { facultyOptions, optionLabel, yearOfStudyOptions } from "@/data/member-profile-options";
import { initials, type DirectoryMember } from "@/lib/members/search";

function LinkedinIcon() {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="block size-[18px] fill-current">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>;
}

export default function MemberCard({ member, isYou = false }: { member: DirectoryMember; isYou?: boolean }) {
  const name = `${member.firstName} ${member.lastName}`;
  const details = [optionLabel(facultyOptions, member.faculty), optionLabel(yearOfStudyOptions, member.yearOfStudy)].filter(Boolean).join(" · ");
  return <Card as="article" padding="compact" className="flex h-full flex-col gap-sm">
    {/* Photo slot: shows initials until members can upload a headshot. */}
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-thumbnail bg-brand-green/25">
      <span aria-hidden="true" className="font-brand text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.02em] text-ink/80">{initials(member) || "?"}</span>
      {isYou && <span className="absolute top-xs left-xs rounded-pill bg-surface px-xs py-xxs font-brand text-caption leading-none text-ink">You</span>}
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-xxs px-xs pb-xs">
      <div className="flex items-start justify-between gap-xs">
        <Heading as="h3" variant="heading-s" className="min-w-0 break-words text-[17px] leading-[1.3]">{name}</Heading>
        {member.linkedinUrl && <a href={member.linkedinUrl} target="_blank" rel="noreferrer" aria-label={`${name} on LinkedIn`} className="-m-xxs shrink-0 rounded-thumbnail p-xxs text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <LinkedinIcon />
        </a>}
      </div>
      {member.major && <Text className="line-clamp-2 break-words">{member.major}</Text>}
      {details && <Text variant="label-s" className="font-normal text-ink-secondary">{details}</Text>}
      {!member.major && !details && <Text variant="label-s" className="font-normal text-ink-tertiary">No details added yet</Text>}
    </div>
  </Card>;
}

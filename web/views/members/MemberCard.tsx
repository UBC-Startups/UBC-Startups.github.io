import { Card, Heading, Text } from "@/components/ui";
import { facultyOptions, optionLabel, yearOfStudyOptions } from "@/data/member-profile-options";
import { initials, type DirectoryMember } from "@/lib/members/search";

export default function MemberCard({ member, isYou = false }: { member: DirectoryMember; isYou?: boolean }) {
  const details = [optionLabel(facultyOptions, member.faculty), optionLabel(yearOfStudyOptions, member.yearOfStudy)].filter(Boolean).join(" · ");
  return <Card as="article" className="flex h-full items-start gap-md">
    <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-green/30 font-brand text-label-m text-ink">{initials(member) || "?"}</span>
    <div className="flex min-w-0 flex-1 flex-col gap-xxs">
      <div className="flex items-center gap-xs">
        <Heading as="h3" variant="heading-s" className="min-w-0 truncate text-[18px]">{member.firstName} {member.lastName}</Heading>
        {isYou && <span className="shrink-0 rounded-pill bg-brand-green/30 px-xs py-xxs font-brand text-caption leading-none text-ink">You</span>}
      </div>
      {member.major && <Text className="break-words">{member.major}</Text>}
      {details && <Text variant="label-s" className="break-words font-normal text-ink-secondary">{details}</Text>}
      {!member.major && !details && <Text variant="label-s" className="font-normal text-ink-tertiary">No details added yet</Text>}
    </div>
  </Card>;
}

import { Button } from "@/components/ui";
import Layout from "@/home/Layout";
import type { DirectoryMember } from "@/lib/members/search";
import MemberDirectory from "./MemberDirectory";
import PortalHeader from "./members/PortalHeader";

export default function Members({ members, currentUserId }: { members: DirectoryMember[]; currentUserId: string }) {
  return <Layout active="Members" footerTitle="Stay in the loop.">
    <section aria-labelledby="members-title" className="flex flex-col gap-xl px-md pt-xl pb-xxxl sm:px-xl sm:pt-xxl">
      <PortalHeader
        title="Members"
        titleId="members-title"
        description="Students, founders, mentors and judges who make up UBC's startup scene."
        action={<Button href="/members/profile" className="self-start sm:self-auto">Edit your profile</Button>}
      />
      <MemberDirectory members={members} currentUserId={currentUserId} />
    </section>
  </Layout>;
}

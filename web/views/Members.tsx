import { Button } from "@/components/ui";
import Layout from "@/home/Layout";
import PageHero from "@/home/sections/PageHero";
import type { DirectoryMember } from "@/lib/members/search";
import MemberDirectory from "./MemberDirectory";

export default function Members({ members, currentUserId }: { members: DirectoryMember[]; currentUserId: string }) {
  return <Layout active="Members" footerTitle="Stay in the loop.">
    <PageHero eyebrow="Community" title="Members" subtitle="Students, founders, mentors and judges who make up UBC's startup scene." />
    <section aria-label="Member directory" className="flex flex-col px-md pt-xxl pb-xxxl sm:px-xl sm:pt-xxxl">
      <MemberDirectory members={members} currentUserId={currentUserId} action={<Button href="/members/profile">Edit your profile</Button>} />
    </section>
  </Layout>;
}

import Layout from "@/home/Layout";
import type { MemberProfile as Profile } from "@/lib/members/profile";
import MemberProfileForm from "./MemberProfileForm";
import PortalHeader from "./members/PortalHeader";

export default function MemberProfile({ profile }: { profile: Profile }) {
  return <Layout active="Members" footerTitle="Stay in the loop.">
    <section aria-labelledby="profile-title" className="flex flex-col gap-xl px-md pt-xl pb-xxxl sm:px-xl sm:pt-xxl">
      <PortalHeader
        title="Your profile"
        titleId="profile-title"
        description="This is how other signed-in members see you in the directory. Only your name is required."
        back={{ href: "/members", label: "Back to members" }}
      />
      <MemberProfileForm profile={profile} />
    </section>
  </Layout>;
}

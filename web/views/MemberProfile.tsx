import { Card, Heading, Text } from "@/components/ui";
import Layout from "@/home/Layout";
import PageHero from "@/home/sections/PageHero";
import { SectionLabel } from "@/home/ui";
import type { MemberProfile as Profile } from "@/lib/members/profile";
import MemberProfileForm from "./MemberProfileForm";

export default function MemberProfile({ profile }: { profile: Profile }) {
  return <Layout active="Members" footerTitle="Stay in the loop.">
    <PageHero eyebrow="Members" title="Your profile" subtitle="Tell other members what you study and where you are in your degree." />
    <section aria-labelledby="profile-title" className="flex flex-col gap-xl px-md pt-20 sm:px-xl sm:pt-30">
      <div className="flex flex-col gap-md">
        <SectionLabel label="Member profile" />
        <Heading id="profile-title" variant="heading-xl">Edit your details.</Heading>
        <Text className="max-w-[560px] text-ink-secondary">Signed-in members can see your name, faculty, major and year in the directory. Everything except your name is optional.</Text>
      </div>
      <Card className="max-w-[640px]">
        <MemberProfileForm profile={profile} />
      </Card>
    </section>
  </Layout>;
}

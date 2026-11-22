import Link from "next/link";
import Layout from "@/home/Layout";
import PageHero from "@/home/sections/PageHero";
import type { MemberProfile as Profile } from "@/lib/members/profile";
import MemberProfileForm from "./MemberProfileForm";

export default function MemberProfile({ profile }: { profile: Profile }) {
  return <Layout active="Members" footerTitle="Stay in the loop.">
    <PageHero eyebrow="Members" title="Your profile" subtitle="How other signed-in members see you in the directory." />
    <section aria-label="Edit your profile" className="flex flex-col gap-lg px-md pt-xxl pb-xxxl sm:px-xl sm:pt-xxxl">
      <Link href="/members" className="inline-flex w-fit items-center gap-xs font-brand text-label-s text-ink-secondary no-underline hover:text-ink">
        <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8H3m4-4L3 8l4 4" /></svg>
        Back to members
      </Link>
      <MemberProfileForm profile={profile} />
    </section>
  </Layout>;
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Loading from "@/app/loading";
import { readSignupAccount } from "@/lib/auth/basic-profile";
import { getMembersRedirect } from "@/lib/auth/signup-routing";
import { readOwnProfile } from "@/lib/members/own-profile";
import MemberProfile from "@/views/MemberProfile";

export const metadata: Metadata = { title: "Your profile | UBC Startups" };

async function ProfileGate() {
  await connection();
  const account = await readSignupAccount();
  const destination = getMembersRedirect(account, "/members/profile");
  if (destination || !account) redirect(destination ?? "/sign-in");
  return <MemberProfile profile={await readOwnProfile(account.userId)} />;
}

export default function Page() {
  return <Suspense fallback={<Loading />}><ProfileGate /></Suspense>;
}

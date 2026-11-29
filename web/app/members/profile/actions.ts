"use server";
import { redirect } from "next/navigation";
import { parseMemberProfile, updateMemberProfile, type MemberProfileFormState } from "@/lib/members/profile";
import { createClient } from "@/lib/supabase/server";

export async function saveMemberProfile(
  _previousState: MemberProfileFormState,
  formData: FormData,
): Promise<MemberProfileFormState> {
  const parsed = parseMemberProfile(formData);
  if (parsed.fieldErrors) return { fieldErrors: parsed.fieldErrors };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) redirect(`/sign-in?next=${encodeURIComponent("/members/profile")}`);
  const result = await updateMemberProfile(supabase, data.claims.sub, parsed.profile);
  return result.error ? result : { saved: true };
}

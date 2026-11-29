import "server-only";
import { createClient } from "@/lib/supabase/server";
import { fromProfileRow, profileColumns, type MemberProfile } from "./profile";

export async function readOwnProfile(userId: string): Promise<MemberProfile> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("profiles").select(profileColumns).eq("user_id", userId).single();
  if (error) throw error;
  return fromProfileRow(data);
}

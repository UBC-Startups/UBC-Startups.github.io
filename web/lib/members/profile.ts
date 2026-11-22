// Validates the member profile form and saves the caller's own profile.

import type { SupabaseClient } from "@supabase/supabase-js";
import { facultyOptions, yearOfStudyOptions, type ProfileOption } from "../../data/member-profile-options";
import { parseBasicProfile } from "../auth/profile-setup";
import type { Database } from "../supabase/database.types";

export type MemberProfile = {
  firstName: string;
  lastName: string;
  faculty: string | null;
  major: string | null;
  yearOfStudy: string | null;
};

export type MemberProfileFieldErrors = Partial<Record<keyof MemberProfile, string>>;

export type MemberProfileFormState = {
  saved?: boolean;
  error?: string;
  fieldErrors?: MemberProfileFieldErrors;
};

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

const MAX_MAJOR_CODE_POINTS = 120;

export const profileColumns = "first_name, last_name, faculty, major, year_of_study";

export function fromProfileRow(row: Omit<ProfileRow, "user_id">): MemberProfile {
  return {
    firstName: row.first_name,
    lastName: row.last_name,
    faculty: row.faculty,
    major: row.major,
    yearOfStudy: row.year_of_study,
  };
}

function choice(formData: FormData, name: string, options: ReadonlyArray<ProfileOption>): string | null | undefined {
  const value = formData.get(name)?.toString() ?? "";
  if (!value) return null;
  return options.some(option => option.value === value) ? value : undefined;
}

export function parseMemberProfile(formData: FormData): { profile: MemberProfile; fieldErrors?: MemberProfileFieldErrors } {
  const names = parseBasicProfile(formData);
  const fieldErrors: MemberProfileFieldErrors = { ...names.fieldErrors };

  const faculty = choice(formData, "faculty", facultyOptions);
  if (faculty === undefined) fieldErrors.faculty = "Choose a faculty from the list.";
  const yearOfStudy = choice(formData, "year_of_study", yearOfStudyOptions);
  if (yearOfStudy === undefined) fieldErrors.yearOfStudy = "Choose a year from the list.";
  const major = formData.get("major")?.toString().trim() || null;
  if (major && Array.from(major).length > MAX_MAJOR_CODE_POINTS)
    fieldErrors.major = `Major must be ${MAX_MAJOR_CODE_POINTS} characters or fewer.`;

  const profile = {
    firstName: names.firstName,
    lastName: names.lastName,
    faculty: faculty ?? null,
    major,
    yearOfStudy: yearOfStudy ?? null,
  };
  return Object.keys(fieldErrors).length ? { profile, fieldErrors } : { profile };
}

export async function updateMemberProfile(
  supabase: SupabaseClient<Database>,
  userId: string,
  profile: MemberProfile,
): Promise<{ error?: string }> {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      first_name: profile.firstName,
      last_name: profile.lastName,
      faculty: profile.faculty,
      major: profile.major,
      year_of_study: profile.yearOfStudy,
    })
    .eq("user_id", userId)
    .select("user_id");
  if (error || !data.length) return { error: "Could not save your profile. Please try again." };
  return {};
}

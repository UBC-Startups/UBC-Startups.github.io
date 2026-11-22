// Member profile choices. Values match the event registration form and the
// checks in supabase/migrations/20261122214838_add_member_profile_fields.sql.

import { ubcVancouverFaculties } from "./ubc-vancouver-faculties";

export type ProfileOption = { value: string; label: string };

export const facultyOptions: ReadonlyArray<ProfileOption> = [
  ...ubcVancouverFaculties,
  { value: "other", label: "Other" },
];

export const yearOfStudyOptions: ReadonlyArray<ProfileOption> = [
  { value: "1", label: "First year" },
  { value: "2", label: "Second year" },
  { value: "3", label: "Third year" },
  { value: "4", label: "Fourth year" },
  { value: "5_plus", label: "Fifth year or higher" },
];

export function optionLabel(options: ReadonlyArray<ProfileOption>, value: string | null): string | null {
  return options.find(option => option.value === value)?.label ?? null;
}

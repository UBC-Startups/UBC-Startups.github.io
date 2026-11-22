import { expect, test } from "@playwright/test";
import { parseMemberProfile } from "../../lib/members/profile";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

test("parses names and optional member details", () => {
  expect(parseMemberProfile(form({ first_name: " Ada ", last_name: "Lovelace", faculty: "science", major: " Computer Science ", year_of_study: "3", linkedin_url: "ca.linkedin.com/in/ada-lovelace/?trk=x" }))).toEqual({
    profile: { firstName: "Ada", lastName: "Lovelace", faculty: "science", major: "Computer Science", yearOfStudy: "3", linkedinUrl: "https://www.linkedin.com/in/ada-lovelace" },
  });
  expect(parseMemberProfile(form({ first_name: "Ada", last_name: "Lovelace", major: "  " })).profile).toMatchObject({ faculty: null, major: null, yearOfStudy: null, linkedinUrl: null });
});

test("rejects unknown choices and blank names", () => {
  expect(parseMemberProfile(form({ first_name: "", last_name: "Lovelace", faculty: "astrology", year_of_study: "9", linkedin_url: "https://example.com/ada" })).fieldErrors).toEqual({
    firstName: "Enter your first name.",
    faculty: "Choose a faculty from the list.",
    yearOfStudy: "Choose a year from the list.",
    linkedinUrl: "Enter a LinkedIn profile link, like linkedin.com/in/your-name.",
  });
});

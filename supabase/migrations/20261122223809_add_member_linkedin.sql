-- Optional LinkedIn profile shown on directory cards. The app normalizes input
-- to https://www.linkedin.com/in/<handle> before saving.
alter table public.profiles
  add column linkedin_url text check (
    linkedin_url ~ '^https://www\.linkedin\.com/in/[^/?#[:space:]]+$' and char_length(linkedin_url) <= 200
  );

grant update (linkedin_url) on public.profiles to authenticated;

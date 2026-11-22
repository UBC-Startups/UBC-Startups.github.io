-- Optional member details shown in the signed-in directory. Values match the
-- event registration choices so matching answers can be copied here with consent.
-- Private or event-only answers stay in event_registrations.
-- Keep the allowed values in sync with web/data/member-profile-options.ts.
alter table public.profiles
  add column faculty text check (faculty in (
    'applied-science', 'arts', 'dentistry', 'education',
    'forestry-and-environmental-stewardship', 'land-and-food-systems', 'medicine',
    'pharmaceutical-sciences', 'science', 'law', 'commerce-and-business-administration',
    'kinesiology', 'music', 'nursing', 'social-work', 'economics', 'other'
  )),
  add column major text check (
    major ~ '^[^[:space:]]' and major ~ '[^[:space:]]$' and char_length(major) <= 120
  ),
  add column year_of_study text check (year_of_study in ('1', '2', '3', '4', '5_plus'));

grant update (faculty, major, year_of_study) on public.profiles to authenticated;

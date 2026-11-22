"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { saveMemberProfile } from "@/app/members/profile/actions";
import { Button, Card, Heading, Text, TextField } from "@/components/ui";
import { facultyOptions, yearOfStudyOptions, type ProfileOption } from "@/data/member-profile-options";
import { normalizeLinkedinUrl, type MemberProfile } from "@/lib/members/profile";
import MemberCard from "./members/MemberCard";

function SelectField({ id, label, options, value, onChange, error }: {
  id: string;
  label: string;
  options: ReadonlyArray<ProfileOption>;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return <div className="min-w-0 text-ink">
    <label htmlFor={id} className="mb-xs block font-brand text-label-m">{label}</label>
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={event => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-description` : undefined}
        className={[
          "box-border w-full min-w-0 cursor-pointer appearance-none rounded-pill border border-solid border-muted bg-surface py-field-y pr-12 pl-lg font-brand text-label-m [line-height:normal] outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent",
          value ? "text-ink" : "text-ink-secondary",
        ].join(" ")}
      >
        <option value="">Not specified</option>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-lg size-4 -translate-y-1/2 fill-none stroke-ink-secondary stroke-[1.6]">
        <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    {error && <p id={`${id}-description`} role="alert" className="mt-xs mb-0 font-brand text-body-s text-brand-red">{error}</p>}
  </div>;
}

export default function MemberProfileForm({ profile }: { profile: MemberProfile }) {
  const [values, setValues] = useState({
    firstName: profile.firstName,
    lastName: profile.lastName,
    faculty: profile.faculty ?? "",
    major: profile.major ?? "",
    yearOfStudy: profile.yearOfStudy ?? "",
    linkedinUrl: profile.linkedinUrl ?? "",
  });
  const [dirty, setDirty] = useState(false);
  const [state, action, pending] = useActionState(saveMemberProfile, {});
  const set = (field: keyof typeof values) => (value: string) => {
    setValues(current => ({ ...current, [field]: value }));
    setDirty(true);
  };
  const errors = state.fieldErrors ?? {};
  // Submitting manually skips React's post-action form reset, which blanks controlled selects.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setDirty(false);
    startTransition(() => action(formData));
  };
  const preview = {
    id: "preview",
    firstName: values.firstName.trim() || "First",
    lastName: values.lastName.trim() || "Last",
    faculty: values.faculty || null,
    major: values.major.trim() || null,
    yearOfStudy: values.yearOfStudy || null,
    linkedinUrl: normalizeLinkedinUrl(values.linkedinUrl.trim()) ?? null,
  };

  return <div className="grid grid-cols-1 items-start gap-xl lg:grid-cols-[minmax(0,1fr)_300px]">
    <Card as="section" aria-labelledby="profile-details-title" padding="none" className="overflow-hidden">
      <form action={action} onSubmit={submit} noValidate>
        <div className="flex flex-col gap-lg p-lg sm:p-xl">
          <div className="flex flex-col gap-xxs">
            <Heading as="h2" id="profile-details-title" variant="heading-s">Profile details</Heading>
            <Text className="text-ink-secondary">Keep these up to date so other members know what you study.</Text>
          </div>
          <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
            <TextField id="first_name" name="first_name" label="First name" required autoComplete="given-name" value={values.firstName} onChange={event => set("firstName")(event.target.value)} error={errors.firstName} />
            <TextField id="last_name" name="last_name" label="Last name" required autoComplete="family-name" value={values.lastName} onChange={event => set("lastName")(event.target.value)} error={errors.lastName} />
            <div className="sm:col-span-2">
              <SelectField id="faculty" label="Faculty / school" options={facultyOptions} value={values.faculty} onChange={set("faculty")} error={errors.faculty} />
            </div>
            <TextField id="major" name="major" label="Major / program" placeholder="e.g. Computer Science" maxLength={120} value={values.major} onChange={event => set("major")(event.target.value)} error={errors.major} />
            <SelectField id="year_of_study" label="Year of study" options={yearOfStudyOptions} value={values.yearOfStudy} onChange={set("yearOfStudy")} error={errors.yearOfStudy} />
            <TextField id="linkedin_url" name="linkedin_url" label="LinkedIn (optional)" placeholder="linkedin.com/in/your-name" inputMode="url" autoComplete="url" containerClassName="sm:col-span-2" value={values.linkedinUrl} onChange={event => set("linkedinUrl")(event.target.value)} error={errors.linkedinUrl} />
          </div>
          {state.error && <Text role="alert" className="rounded-field border-l-2 border-solid border-brand-red bg-canvas px-md py-sm text-ink">{state.error}</Text>}
        </div>
        <div className="flex flex-col-reverse gap-sm border-0 border-t border-solid border-muted bg-canvas/60 px-lg py-md sm:flex-row sm:items-center sm:justify-between sm:px-xl">
          <Text role="status" variant="label-s" className="font-normal text-ink-secondary">
            {pending ? "Saving…" : state.saved && !dirty ? "All changes saved." : dirty ? "You have unsaved changes." : ""}
          </Text>
          <Button type="submit" disabled={pending} className="w-full sm:w-auto">Save profile</Button>
        </div>
      </form>
    </Card>

    <aside aria-labelledby="profile-preview-title" className="flex w-full max-w-[300px] flex-col gap-sm lg:sticky lg:top-xl">
      <Text as="span" id="profile-preview-title" variant="label-m">Directory preview</Text>
      <MemberCard member={preview} isYou />
      <Text variant="body-s" className="text-ink-secondary">Only signed-in members can see the directory. Leave a field as “Not specified” to keep it off your card.</Text>
    </aside>
  </div>;
}

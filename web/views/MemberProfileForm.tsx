"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { saveMemberProfile } from "@/app/members/profile/actions";
import { Button, Text, TextField } from "@/components/ui";
import { facultyOptions, yearOfStudyOptions, type ProfileOption } from "@/data/member-profile-options";
import type { MemberProfile } from "@/lib/members/profile";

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
    <select
      id={id}
      name={id}
      value={value}
      onChange={event => onChange(event.target.value)}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-description` : undefined}
      className="box-border w-full min-w-0 rounded-pill border border-solid border-muted bg-surface px-lg py-field-y font-brand text-label-m text-ink [line-height:normal] outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
    >
      <option value="">Prefer not to say</option>
      {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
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
  });
  const [state, action, pending] = useActionState(saveMemberProfile, {});
  const set = (field: keyof typeof values) => (value: string) => setValues(current => ({ ...current, [field]: value }));
  const errors = state.fieldErrors ?? {};
  // Submitting manually skips React's post-action form reset, which blanks controlled selects.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  };

  return <form action={action} onSubmit={submit} noValidate className="flex flex-col gap-lg">
    <div className="grid grid-cols-1 gap-lg sm:grid-cols-2">
      <TextField id="first_name" name="first_name" label="First name" required autoComplete="given-name" value={values.firstName} onChange={event => set("firstName")(event.target.value)} error={errors.firstName} />
      <TextField id="last_name" name="last_name" label="Last name" required autoComplete="family-name" value={values.lastName} onChange={event => set("lastName")(event.target.value)} error={errors.lastName} />
    </div>
    <SelectField id="faculty" label="Faculty / school" options={facultyOptions} value={values.faculty} onChange={set("faculty")} error={errors.faculty} />
    <TextField id="major" name="major" label="Major / program" maxLength={120} value={values.major} onChange={event => set("major")(event.target.value)} error={errors.major} />
    <SelectField id="year_of_study" label="Year of study" options={yearOfStudyOptions} value={values.yearOfStudy} onChange={set("yearOfStudy")} error={errors.yearOfStudy} />
    {state.error && <Text role="alert" className="rounded-field border-l-2 border-solid border-brand-red bg-canvas px-md py-sm text-ink">{state.error}</Text>}
    {state.saved && !pending && <Text role="status" className="text-ink-secondary">Profile saved.</Text>}
    <div className="flex flex-wrap gap-md">
      <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save profile"}</Button>
      <Button href="/members" variant="secondary">Back to directory</Button>
    </div>
  </form>;
}

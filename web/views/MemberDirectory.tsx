"use client";

import { useState, type ReactNode } from "react";
import { Button, Text, TextField } from "@/components/ui";
import { filterMembers, type DirectoryMember } from "@/lib/members/search";
import MemberCard from "./members/MemberCard";

const PAGE_SIZE = 12;

export default function MemberDirectory({ members, currentUserId, action }: { members: DirectoryMember[]; currentUserId: string; action?: ReactNode }) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const matches = filterMembers(members, query);
  const visible = matches.slice(0, visibleCount);

  return <div className="flex flex-col gap-lg">
    <div className="flex flex-col gap-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-[380px]">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 left-lg size-4 -translate-y-1/2 fill-none stroke-ink-secondary stroke-[1.5]">
          <circle cx="7" cy="7" r="5" /><path d="m11 11 3.5 3.5" strokeLinecap="round" />
        </svg>
        <TextField
          id="member-search"
          type="search"
          label="Search members by name"
          hideLabel
          placeholder="Search by name"
          autoComplete="off"
          value={query}
          onChange={event => { setQuery(event.target.value); setVisibleCount(PAGE_SIZE); }}
          className="pl-12"
        />
      </div>
      <div className="flex items-center justify-between gap-md">
        <Text variant="label-s" aria-live="polite" className="font-normal text-ink-secondary">
          {matches.length ? `${matches.length} ${matches.length === 1 ? "member" : "members"}` : query ? `No members match “${query.trim()}”.` : "No members yet."}
        </Text>
        {action}
      </div>
    </div>

    {visible.length > 0 && <ul className="m-0 grid list-none grid-cols-2 gap-sm p-0 sm:grid-cols-3 sm:gap-md lg:grid-cols-4">
      {visible.map(member => <li key={member.id}><MemberCard member={member} isYou={member.id === currentUserId} /></li>)}
    </ul>}

    {visible.length < matches.length && <Button variant="secondary" className="self-center" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>Load more members</Button>}
  </div>;
}

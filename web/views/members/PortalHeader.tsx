import Link from "next/link";
import type { ReactNode } from "react";
import { Heading, Text } from "@/components/ui";

// Compact header shared by the signed-in member pages, matching the event registration portal.
export default function PortalHeader({ title, titleId, description, back, action }: {
  titleId: string;
  title: string;
  description: string;
  back?: { href: string; label: string };
  action?: ReactNode;
}) {
  return <header className="flex flex-col gap-lg">
    {back && <Link href={back.href} className="inline-flex w-fit items-center gap-xs font-brand text-label-s text-ink-secondary no-underline hover:text-ink">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8H3m4-4L3 8l4 4" /></svg>
      {back.label}
    </Link>}
    <div className="flex flex-col gap-lg sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-[560px] flex-col gap-xs">
        <span aria-hidden="true" className="mb-xs block h-1 w-10 rounded-pill bg-brand-green" />
        <Heading as="h1" id={titleId} variant="heading-xl" className="text-[clamp(32px,3.4vw,44px)] tracking-[-0.03em]">{title}</Heading>
        <Text className="text-ink-secondary">{description}</Text>
      </div>
      {action}
    </div>
  </header>;
}

"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentPropsWithoutRef } from "react";

// The router owns the pending state, including interrupted navigations.
function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <span hidden className="routePending" /> : null;
}

type Props = ComponentPropsWithoutRef<"a"> & { prefetch?: boolean };

export function PageLink({ href, children, prefetch, ...props }: Props) {
  if (!href?.startsWith("/") || href.startsWith("//")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={prefetch} {...props}>
      {children}
      <Pending />
    </Link>
  );
}

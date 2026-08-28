"use client";

import Link from "next/link";

import { BProgress } from "@bprogress/core";

export default function BProgressLink({ path, children }) {
  return (
    <Link href={path} onClick={() => BProgress.done(true)}>
      {children}
    </Link>
  );
}

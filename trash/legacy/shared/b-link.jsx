"use client";

import Link from "next/link";

import { Progress } from "@bprogress/core";

export default function BLink(props) {
  return (
    <Link {...props} onClick={() => Progress.done(true)}>
      {props.children}
    </Link>
  );
}

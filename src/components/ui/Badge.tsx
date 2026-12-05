import type { HTMLAttributes } from "react";

export default function Badge(props: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      className={`inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800 ${props.className ?? ""}`.trim()}
    />
  );
}

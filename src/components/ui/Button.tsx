import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;
type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

const className =
  "inline-flex items-center justify-center rounded-full bg-orange-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-orange-700";

export default function Button(props: ButtonProps | LinkButtonProps) {
  if ("href" in props) {
    const { href, className: customClassName, ...anchorProps } = props;
    return (
      <Link
        href={href}
        className={`${className} ${customClassName ?? ""}`.trim()}
        {...anchorProps}
      />
    );
  }

  const { className: customClassName, ...buttonProps } = props;
  return (
    <button
      className={`${className} ${customClassName ?? ""}`.trim()}
      {...buttonProps}
    />
  );
}

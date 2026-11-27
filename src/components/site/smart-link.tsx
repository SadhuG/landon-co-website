import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export type SmartLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

/** next/link for site routes, a plain <a> for tel:, mailto: and other sites. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  }
  return <Link href={href} {...props} />;
}

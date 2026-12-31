"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface WhatsAppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  source?: string;
  children: ReactNode;
}

export function WhatsAppLink({
  source = "header_or_card",
  onClick,
  children,
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackWhatsAppClick(source);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

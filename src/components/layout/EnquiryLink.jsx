"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EnquiryLink(props) {
  const path = usePathname();
  if (path === "/contact") return <a {...props} href="#enquiry" />;
  const service = path.match(/^\/services\/([^/]+)$/)?.[1];
  return <Link {...props} href={service ? "/contact?service=" + encodeURIComponent(service) : "/contact"} />;
}

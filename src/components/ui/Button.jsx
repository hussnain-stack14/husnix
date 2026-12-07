import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "" }) {
  const Component = href ? Link : "button";
  return <Component href={href} className={`btn ${variant === "secondary" ? "secondary" : ""} ${className}`}>{children}</Component>;
}

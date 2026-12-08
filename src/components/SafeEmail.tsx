import { useEffect, useState, type ReactNode, type MouseEvent } from "react";

export function SafeEmail({
  email,
  subject,
  className,
  children,
  label,
}: {
  email: string;
  subject?: string;
  className?: string;
  children?: ReactNode;
  label?: ReactNode;
}) {
  const [href, setHref] = useState<string | undefined>(undefined);
  const atIndex = email.indexOf("@");
  const local = atIndex >= 0 ? email.slice(0, atIndex) : email;
  const domain = atIndex >= 0 ? email.slice(atIndex + 1) : "";
  const fullMailto = subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;

  useEffect(() => {
    setHref(fullMailto);
  }, [fullMailto]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!href) {
      e.preventDefault();
      window.location.href = fullMailto;
    }
  };

  return (
    <a href={href ?? "#email"} onClick={handleClick} className={className}>
      {children}
      {label ?? (
        domain ? (
          <span>
            <span>{local}</span>
            <span>@</span>
            <span>{domain}</span>
          </span>
        ) : (
          <span>{email}</span>
        )
      )}
    </a>
  );
}

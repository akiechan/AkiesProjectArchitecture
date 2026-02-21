'use client';

export default function SiteUrl({ href, label }: { href: string; label: string }) {
  return (
    <span
      className="site-url"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        window.open(href, '_blank');
      }}
    >
      {label}
    </span>
  );
}

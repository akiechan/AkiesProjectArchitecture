'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Overview' },
  { href: '/hobby', label: 'Hobby' },
  { href: '/pillio', label: 'Pillio' },
  { href: '/planmykids', label: 'PlanMyKids' },
  { href: '/setup', label: 'Setup Guide' },
  { href: '/costs', label: 'Costs' },
];

export default function Nav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/hobby') {
      return pathname === '/hobby' || pathname === '/kanjikids' || pathname === '/tellmewords';
    }
    return pathname === href;
  };

  return (
    <nav className="top-nav">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={isActive(item.href) ? 'active' : ''}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

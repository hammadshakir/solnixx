'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Brand from './Brand';
import Icon from './Icon';
import WhatsAppLink from './WhatsAppLink';
import { nav } from '@/data/site';
import { messages } from '@/data/links';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Brand />
        <button
          ref={button}
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'x' : 'menu'} />
        </button>
        <nav id="nav" className={open ? 'is-open' : undefined} aria-label="Main">
          <ul>
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <WhatsAppLink className="btn btn-navy" message={messages.general}>WhatsApp us</WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}

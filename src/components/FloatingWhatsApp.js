'use client';

import { usePathname } from 'next/navigation';
import WhatsAppLink from './WhatsAppLink';
import { messages } from '@/data/links';

export default function FloatingWhatsApp() {
  // On phones it would cover the Enroll and form buttons on these pages.
  const away = /^\/(courses|contact)/.test(usePathname());
  return (
    <WhatsAppLink
      className={away ? 'float is-away' : 'float'}
      message={messages.general}
      label="Chat with us on WhatsApp"
    />
  );
}

'use client';

import { useState } from 'react';
import Icon from './Icon';
import { site } from '@/data/site';
import { mailto, whatsapp } from '@/data/links';

// The site has no server, so the form opens WhatsApp or the visitor's
// email app with the message already written. The visitor presses send.
export default function ContactForm() {
  const [status, setStatus] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, value.trim()])
    );
    const blank = ['name', 'subject', 'message'].find((key) => !data[key]);
    if (blank) {
      setStatus('Fill in your name, subject and message to continue.');
      form.elements[blank].focus();
      return;
    }

    const sender = `Name: ${data.name}\nEmail: ${data.email}`;

    if (e.nativeEvent.submitter?.value === 'email') {
      window.location.href = mailto(data.subject, `${data.message}\n\n${sender}`);
      setStatus(`Your email app should now be open. Press send there to reach us. If nothing opened, write to ${site.email}.`);
      return;
    }

    const url = whatsapp(`Hello Solnixx Solutions!\n\n${sender}\nSubject: ${data.subject}\n\n${data.message}`);
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.href = url;
    setStatus('WhatsApp is opening with your message. Press send there to reach us.');
  }

  return (
    <form onSubmit={onSubmit}>
      <h2 className="h3">Write your message</h2>
      <p>We will put this into a WhatsApp message for you to send.</p>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={120} />
      </div>
      <div className="field full">
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" type="text" required maxLength={120} />
      </div>
      <div className="field full">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required maxLength={1500} />
      </div>
      <div className="actions full">
        <button className="btn btn-orange" type="submit" value="whatsapp"><Icon name="whatsapp" />Continue in WhatsApp</button>
        <button className="btn btn-line" type="submit" value="email"><Icon name="mail" />Use email instead</button>
      </div>
      <p className="status full" role="status">{status}</p>
    </form>
  );
}

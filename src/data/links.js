import { site } from './site';

export const whatsapp = (message) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailto = (subject, body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}` +
  (body && `&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);

export const messages = {
  general: 'Hello Solnixx Solutions! I have a question.',
  client:
    'Hello! I am interested in getting a software project developed by Solnixx Solutions. I would like to discuss my requirements.',
  student:
    'Hello! I am interested in joining a course at Solnixx Solutions. Please share the admission details and fee structure.',
  portfolio:
    'Hello! I would like to see examples of software projects Solnixx Solutions has worked on.',
  course: (name) =>
    `Hello! I am interested in joining your ${name} course. Please share the admission details and fee structure.`,
};

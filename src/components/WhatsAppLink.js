import Icon from './Icon';
import { whatsapp } from '@/data/links';

export default function WhatsAppLink({ message, className, label, icon = true, children }) {
  return (
    <a className={className} href={whatsapp(message)} target="_blank" rel="noopener" aria-label={label}>
      {icon && <Icon name="whatsapp" />}
      {children}
    </a>
  );
}

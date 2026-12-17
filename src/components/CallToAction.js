import WhatsAppLink from './WhatsAppLink';
import { messages } from '@/data/links';

export default function CallToAction() {
  return (
    <section className="section cta">
      <div className="wrap cta-grid">
        <div>
          <h2>Have a project to build?</h2>
          <p>Tell us what you need and we will talk through it with you.</p>
          <WhatsAppLink className="btn btn-orange" message={messages.client}>Discuss your project</WhatsAppLink>
        </div>
        <div>
          <h2>Want to learn a tech skill?</h2>
          <p>Ask about admission, timings and which course suits you.</p>
          <WhatsAppLink className="btn btn-orange" message={messages.student}>Ask about courses</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}

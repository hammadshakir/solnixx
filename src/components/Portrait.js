import { founder } from '@/data/site';

export default function Portrait() {
  return (
    <div className="portrait">
      <img
        src="/images/hammad-shakir-800.webp"
        srcSet="/images/hammad-shakir-480.webp 480w, /images/hammad-shakir-800.webp 800w"
        sizes="(min-width: 860px) 400px, 88vw"
        width="800"
        height="955"
        loading="lazy"
        alt={`${founder.name} in a black suit and white shirt`}
      />
    </div>
  );
}
